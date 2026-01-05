# Backend Setup & Deployment Instructions

## Local Testing

1. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Configure Environment Variables**
   - Open `server/.env`
   - Replace `your_resend_api_key_here` with your actual Resend API key
   - Get your API key from: https://resend.com/api-keys

3. **Start Backend Server**
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

4. **Test the Form**
   - Fill out the contact form on your site
   - Check console for email send confirmations
   - Verify emails in inbox (check spam folder too)

---

## Deploying to Render

### Step 1: Push to GitHub

```bash
cd server
git init
git add .
git commit -m "Initial backend setup"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to https://render.com and sign in
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name**: innvox-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variables:
   - `RESEND_API_KEY`: your_api_key
   - `CLIENT_EMAIL`: connect@innvox.in
   - `FRONTEND_URL`: https://your-frontend-domain.com

6. Click **Create Web Service**

### Step 3: Update Frontend

After deployment, update your frontend `.env`:

```
VITE_API_URL=https://innvox-backend.onrender.com
```

Rebuild your frontend with the new API URL.

---

## Resend Setup

1. **Create Account**: https://resend.com
2. **Verify Domain** (Optional but recommended):
   - Go to Domains
   - Add your domain
   - Add DNS records to verify
   - This allows sending from `noreply@yourdomain.com`

3. **Without Domain Verification**:
   - Use `onboarding@resend.dev` as sender
   - Limited to 100 emails/day
   - May land in spam

---

## Testing Checklist

- [ ] Backend starts without errors
- [ ] Form submission returns success
- [ ] Client receives form details email
- [ ] User receives confirmation email
- [ ] Success message shows with checkmark
- [ ] Error handling works (try with invalid data)
- [ ] Dark mode styles work correctly
