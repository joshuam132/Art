# Dawati Buddy

1. Upload this folder to a GitHub repository.
2. In Vercel, choose Add New > Project and import the repository.
3. Add every variable in `.env.example` under Environment Variables, then deploy.
4. Set APP_URL to your real Vercel address (no slash at the end) and redeploy.
5. In Paystack, set the webhook URL to https://YOUR-ADDRESS/api/webhook
6. Test with your Paystack test key before switching to the live key.

GMAIL_APP_PASSWORD is a Google "app password" (needs 2-step verification), not your normal password.
