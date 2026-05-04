# Free Deployment Guide for Aminur's Portfolio Website

Since your website includes a Node.js backend for the contact form, you need hosting that supports server-side applications. Here are the best free options:

## 🚀 Recommended Free Hosting Options

### 1. **Vercel** (Recommended - Easiest)
**Best for:** Beginners, automatic deployments
- **Free Tier:** Serverless functions, custom domains, HTTPS
- **Backend Support:** ✅ Full Node.js support
- **Setup Time:** 5-10 minutes
- **Limitations:** 100GB bandwidth/month, 10 serverless functions

#### How to Deploy on Vercel:

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub/GitLab/Bitbucket

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Prepare Your Project**
   ```bash
   # In your project directory
   vercel login
   vercel
   ```

4. **Configure for Production**
   Create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       },
       {
         "src": "**/*",
         "use": "@vercel/static"
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "/server.js"
       },
       {
         "src": "/(.*)",
         "dest": "/$1"
       }
     ],
     "env": {
       "EMAIL_USER": "@email_user",
       "EMAIL_PASS": "@email_pass"
     }
   }
   ```

5. **Deploy**
   ```bash
   vercel --prod
   ```

### 2. **Render** (Great Alternative)
**Best for:** Simple deployment, good performance
- **Free Tier:** 750 hours/month, custom domains
- **Backend Support:** ✅ Full Node.js support
- **Setup Time:** 10-15 minutes
- **Limitations:** Sleeps after 15 minutes inactivity

#### How to Deploy on Render:

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Connect Repository**
   - Push your code to GitHub
   - Connect your GitHub account to Render

3. **Create Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** aminur-portfolio
     - **Runtime:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `node server.js`
     - **Instance Type:** Free

4. **Set Environment Variables**
   - Add `EMAIL_USER` and `EMAIL_PASS`
   - Add `PORT=3000`

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)

### 3. **Heroku** (Classic Option)
**Best for:** Established platform, reliable
- **Free Tier:** 550-1000 dyno hours/month
- **Backend Support:** ✅ Full Node.js support
- **Setup Time:** 10-15 minutes
- **Limitations:** Sleeps after 30 minutes inactivity

#### How to Deploy on Heroku:

1. **Create Heroku Account**
   - Go to [heroku.com](https://heroku.com)
   - Sign up for free

2. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download from heroku.com
   
   # Linux
   snap install heroku --classic
   ```

3. **Login and Initialize**
   ```bash
   heroku login
   heroku create aminur-portfolio
   ```

4. **Create Procfile**
   Create `Procfile` (no extension):
   ```
   web: node server.js
   ```

5. **Set Environment Variables**
   ```bash
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASS=your-app-password
   ```

6. **Deploy**
   ```bash
   git add .
   git commit -m "Initial deploy"
   git push heroku main
   ```

### 4. **Railway** (Modern Alternative)
**Best for:** Modern interface, good for developers
- **Free Tier:** $5 credit/month, 500 hours
- **Backend Support:** ✅ Full Node.js support
- **Setup Time:** 5-10 minutes
- **Limitations:** Credit-based system

#### How to Deploy on Railway:

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy from GitHub**
   - Click "Deploy from GitHub repo"
   - Select your repository
   - Railway will auto-detect Node.js

3. **Configure Environment**
   - Add environment variables in dashboard
   - Set port to 3000

4. **Deploy**
   - Railway will automatically deploy

## 📋 Deployment Checklist

### Before Deployment:

1. **Test Locally**
   ```bash
   npm start
   # Test contact form works
   ```

2. **Update Environment Variables**
   - Set real Gmail credentials
   - Test email sending

3. **Optimize for Production**
   ```bash
   # Add to package.json scripts
   "start": "node server.js",
   "engines": {
     "node": ">=14.0.0"
   }
   ```

4. **Create .gitignore**
   ```
   node_modules
   .env
   .DS_Store
   *.log
   ```

### After Deployment:

1. **Test Live Site**
   - Check all sections load
   - Test contact form
   - Verify responsive design

2. **Set Custom Domain** (optional)
   - Follow platform instructions
   - Update DNS records

3. **Monitor Usage**
   - Check bandwidth limits
   - Monitor uptime

## 🔧 Alternative: Static Hosting (No Contact Form)

If you want simpler hosting without the backend:

### Options:
- **Netlify** - Drag & drop deployment
- **GitHub Pages** - Free for public repos
- **Firebase Hosting** - Google's free hosting

### Steps:
1. Remove contact form or replace with mailto link
2. Deploy only `index.html` and `script.js`
3. No server needed

## 🎯 My Recommendation

**Use Vercel** because:
- Easiest setup process
- Excellent performance
- Generous free tier
- Automatic HTTPS
- Custom domain support
- Great documentation

## 📞 Need Help?

If you run into issues:
1. Check platform documentation
2. Verify environment variables
3. Test locally first
4. Check logs for errors

Your website is production-ready and should deploy successfully on any of these platforms!
