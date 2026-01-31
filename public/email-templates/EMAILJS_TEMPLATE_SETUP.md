# EmailJS Template Setup for WalletX

## 🚨 IMPORTANT: EmailJS Template Configuration

To fix the "recipients address is corrupted" error, you need to configure your EmailJS template correctly.

## 📧 EmailJS Dashboard Setup

### 1. Go to your EmailJS Dashboard
- Visit: https://dashboard.emailjs.com/
- Login with your account
- Go to "Email Templates"
- Edit your template: `template_ic0yo9s`

### 2. Template Settings (CRITICAL)

**To Email Field:** Set this to the user's email address
```
{{user_email}}
```

**From Name:** 
```
WalletX Team
```

**Subject:**
```
🔐 WalletX Escrow Created - {{amount}} {{currency}}
```

### 3. Template Content Options

#### Option A: Use HTML Template (Recommended)
Copy the entire content from `email-templates/walletx-escrow-notification.html` and paste it into your EmailJS template.

#### Option B: Simple Text Template
```
🎉 WalletX Escrow Created Successfully!

📋 Escrow Details:
• Amount: {{amount}} {{currency}}
• Recipient: {{recipientAddress}}
• Network: {{network}}
• Transaction Hash: {{transactionHash}}
• Created: {{createdAt}}

🔗 View on Explorer: {{explorerUrl}}

🛡️ Security Information:
Your funds are now securely held in the WalletX smart contract. The recipient can claim them, or you can refund if unclaimed.

📱 Track Your Escrow:
Visit {{websiteUrl}} to monitor your escrow status.

Thank you for using WalletX! 🚀

---
WalletX Team
{{websiteUrl}}
```

## 🔧 Template Variables Used

Make sure these variables are available in your template:
- `{{user_email}}` - Recipient email (THIS IS CRITICAL)
- `{{transactionHash}}` - Transaction hash
- `{{recipientAddress}}` - Recipient wallet address
- `{{amount}}` - Escrow amount
- `{{currency}}` - Token symbol (ETH, MATIC, etc.)
- `{{network}}` - Blockchain network
- `{{createdAt}}` - Creation timestamp
- `{{explorerUrl}}` - Blockchain explorer link
- `{{websiteUrl}}` - WalletX website
- `{{supportUrl}}` - Support page
- `{{whitepaperUrl}}` - Whitepaper link
- `{{currentYear}}` - Current year

## ✅ After Setup

1. Save your EmailJS template
2. Test the email using the green "Test" button in WalletX
3. Check your inbox for the test email

## 🔍 Troubleshooting

If you still get errors:
1. Make sure the "To Email" field is set to `{{user_email}}`
2. Verify all template variables are spelled correctly
3. Check that your EmailJS service is active
4. Ensure your Gmail connection (if using Gmail) is still active

The key fix is using `{{user_email}}` as the recipient field instead of `{{to_email}}` or other variations.