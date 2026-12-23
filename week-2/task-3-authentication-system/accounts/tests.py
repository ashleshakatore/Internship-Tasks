from django.test import TestCase
from django.core.cache import cache
from rest_framework.test import APITestCase

from .models import User

# Create your tests here.

VALID = {'username': 'asha_p', 'email': 'asha@example.com', 'password': 'Str0ng!Pass99', 'confirm_password': 'Str0ng!Pass99'}


class AuthFlowTests(APITestCase):
    def setUp(self):
        cache.clear()  # reset rate limits between tests

    def register(self, **changes):
        return self.client.post('/api/auth/register/', {**VALID, **changes}, format='json')

    def login(self, password='Str0ng!Pass99', email='asha@example.com'):
        return self.client.post('/api/auth/login/', {'email': email, 'password': password}, format='json')

    def test_register_hashes_password_with_bcrypt(self):
        self.assertEqual(self.register().status_code, 201)
        stored = User.objects.get(username='asha_p').password
        self.assertTrue(stored.startswith('bcrypt_sha256$'))
        self.assertNotIn('Str0ng', stored)

    def test_duplicate_email_and_username_rejected(self):
        self.register()
        self.assertIn('email', self.register(username='other_user', email='ASHA@example.com').json())
        self.assertIn('username', self.register(email='new@example.com').json())

    def test_weak_and_mismatched_passwords_rejected(self):
        self.assertIn('password', self.register(password='12345678', confirm_password='12345678').json())
        self.assertIn('confirm_password', self.register(confirm_password='Different!99').json())

    def test_invalid_username_rejected(self):
        self.assertIn('username', self.register(username='bad name<script>').json())

    def test_wrong_credentials_give_generic_error(self):
        self.register()
        wrong_password = self.login(password='Wrong!Pass99')
        unknown_email = self.login(email='nobody@example.com')
        self.assertEqual(wrong_password.status_code, 401)
        self.assertEqual(wrong_password.json(), unknown_email.json())

    def test_protected_route_needs_valid_token(self):
        self.assertEqual(self.client.get('/api/auth/profile/').status_code, 401)
        self.client.credentials(HTTP_AUTHORIZATION='Bearer not-a-real-token')
        self.assertEqual(self.client.get('/api/auth/profile/').status_code, 401)

    def test_login_profile_logout_invalidates_refresh_token(self):
        self.register()
        tokens = self.login().json()
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {tokens['access']}")
        self.assertEqual(self.client.get('/api/auth/profile/').json()['email'], 'asha@example.com')
        self.assertEqual(self.client.post('/api/auth/logout/', {'refresh': tokens['refresh']}, format='json').status_code, 200)
        self.client.credentials()
        self.assertEqual(self.client.post('/api/auth/token/refresh/', {'refresh': tokens['refresh']}, format='json').status_code, 401)

    def test_login_is_rate_limited(self):
        self.register()
        codes = [self.login(password='Wrong!Pass99').status_code for _ in range(7)]
        self.assertEqual(codes[-1], 429)

    def test_pages_load(self):
        for url in ('/register/', '/login/', '/dashboard/'):
            self.assertEqual(self.client.get(url).status_code, 200)