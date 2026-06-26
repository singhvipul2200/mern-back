exports.otpVerificationEmail = (email, otpCode) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Verify Your Email - HireEdge</title>
</head>
<body style="margin:0; padding:0; background:#F3F6FB; font-family:Arial, Helvetica, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
<tr><td align="center" style="padding:40px 30px 20px;"><h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1><p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p></td></tr>
<tr><td align="center"><div style="width:70px; height:70px; background:#EEF4FF; border-radius:16px; line-height:70px; font-size:32px;">✉️</div></td></tr>
<tr><td align="center" style="padding:25px 40px 0;"><h2 style="margin:0; color:#1846B9; font-size:38px; font-weight:700;">Verify Your Email</h2></td></tr>
<tr><td align="center" style="padding:20px 40px;"><p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">We've sent a verification code to</p><p style="margin:10px 0 0; color:#1846B9; font-size:20px; font-weight:600;">${email}</p><p style="margin:25px 0 0; color:#6B7280; font-size:18px; line-height:1.7;">Please enter the OTP below to complete your registration and verify your account.</p></td></tr>
<tr><td align="center" style="padding:15px 40px 10px;"><div style="display:inline-block; padding:20px 50px; border:2px solid #D6E3FF; border-radius:14px; background:#FAFCFF; color:#1846B9; font-size:36px; font-weight:700; letter-spacing:12px;">${otpCode}</div></td></tr>
<tr><td align="center" style="padding:25px 40px;"><a href="#" style="display:inline-block; background:#1846B9; color:#ffffff; text-decoration:none; padding:16px 40px; border-radius:10px; font-size:18px; font-weight:600;">Verify & Complete</a></td></tr>
<tr><td style="padding:20px 40px;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC; border-left:4px solid #1846B9; border-radius:10px;"><tr><td style="padding:20px;"><h3 style="margin:0 0 12px; color:#1846B9; font-size:18px;">Security Information</h3><ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;"><li>This OTP expires in 10 minutes.</li><li>Never share your OTP with anyone.</li><li>HireEdge will never ask for your OTP via phone or email.</li></ul></td></tr></table></td></tr>
<tr><td align="center" style="padding:30px; border-top:1px solid #E5E7EB;"><p style="margin:0; color:#9CA3AF; font-size:14px;">© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.</p><p style="margin:10px 0 0; color:#9CA3AF; font-size:13px;">If you didn't request this verification, please ignore this email.</p></td></tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;
};


exports.otpResetPasswordEmail = (email, otpCode) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Reset Your Password - HireEdge</title>
</head>
<body style="margin:0; padding:0; background:#F3F6FB; font-family:Arial, Helvetica, sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff; border-radius:20px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
<tr><td align="center" style="padding:40px 30px 20px;"><h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1><p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p></td></tr>
<tr><td align="center"><div style="width:70px; height:70px; background:#FFF1F2; border-radius:16px; line-height:70px; font-size:32px;">🔒</div></td></tr>
<tr><td align="center" style="padding:25px 40px 0;"><h2 style="margin:0; color:#1846B9; font-size:38px; font-weight:700;">Reset Password</h2></td></tr>
<tr><td align="center" style="padding:20px 40px;"><p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">A password reset request was made for</p><p style="margin:10px 0 0; color:#1846B9; font-size:20px; font-weight:600;">${email}</p><p style="margin:25px 0 0; color:#6B7280; font-size:18px; line-height:1.7;">Please use the following recovery code to securely change your password.</p></td></tr>
<tr><td align="center" style="padding:15px 40px 10px;"><div style="display:inline-block; padding:20px 50px; border:2px solid #FCA5A5; border-radius:14px; background:#FFF5F5; color:#DC2626; font-size:36px; font-weight:700; letter-spacing:12px;">${otpCode}</div></td></tr>
<tr><td align="center" style="padding:25px 40px;"><a href="#" style="display:inline-block; background:#1846B9; color:#ffffff; text-decoration:none; padding:16px 40px; border-radius:10px; font-size:18px; font-weight:600;">Reset Password</a></td></tr>
<tr><td style="padding:20px 40px;"><table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC; border-left:4px solid #DC2626; border-radius:10px;"><tr><td style="padding:20px;"><h3 style="margin:0 0 12px; color:#DC2626; font-size:18px;">Security Information</h3><ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;"><li>This recovery code expires in 10 minutes.</li><li>If you did not request this, please secure your account immediately.</li><li>Never share this code with anyone.</li></ul></td></tr></table></td></tr>
<tr><td align="center" style="padding:30px; border-top:1px solid #E5E7EB;"><p style="margin:0; color:#9CA3AF; font-size:14px;">© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.</p><p style="margin:10px 0 0; color:#9CA3AF; font-size:13px;">If you didn't request this change, please ignore this email.</p></td></tr>
</table>
</td>
</tr>
</table>
</body>
</html>
`;
};


exports.otpForgotPasswordEmail = (email, otpCode) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Reset Your Password - HireEdge</title>
</head>

<body style="
  margin:0;
  padding:0;
  background:#F3F6FB;
  font-family:Arial, Helvetica, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F6FB;padding:40px 20px;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" border="0" style="
  background:#ffffff;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 4px 20px rgba(0,0,0,0.08);
">

<!-- Header -->
<tr>
<td align="center" style="padding:40px 30px 20px;">
<h1 style="margin:0; color:#1846B9; font-size:42px; font-weight:700;">HireEdge</h1>
<p style="margin:8px 0 0; letter-spacing:4px; color:#6B7280; font-size:14px;">CONSULTING</p>
</td>
</tr>

<!-- Icon -->
<tr>
<td align="center">
<div style="
  width:70px;
  height:70px;
  background:#FFF1F2;
  border-radius:16px;
  line-height:70px;
  font-size:32px;
">
🔒
</div>
</td>
</tr>

<!-- Title -->
<tr>
<td align="center" style="padding:25px 40px 0;">
<h2 style="
  margin:0;
  color:#1846B9;
  font-size:38px;
  font-weight:700;
">
Forgot Password
</h2>
</td>
</tr>

<!-- Description -->
<tr>
<td align="center" style="padding:20px 40px;">
<p style="margin:0; color:#6B7280; font-size:18px; line-height:1.7;">
A password reset request was made for
</p>
<p style="margin:10px 0 0; color:#1846B9; font-size:20px; font-weight:600;">
${email}
</p>
<p style="margin:25px 0 0; color:#6B7280; font-size:18px; line-height:1.7;">
Please enter the verification code below to securely update your password and regain access.
</p>
</td>
</tr>

<!-- OTP Code Box -->
<tr>
<td align="center" style="padding:15px 40px 10px;">
<div style="
  display:inline-block;
  padding:20px 50px;
  border:2px solid #FCA5A5;
  border-radius:14px;
  background:#FFF5F5;
  color:#DC2626;
  font-size:36px;
  font-weight:700;
  letter-spacing:12px;
">
${otpCode}
</div>
</td>
</tr>

<!-- Button -->
<tr>
<td align="center" style="padding:25px 40px;">
<a href="#" style="
  display:inline-block;
  background:#1846B9;
  color:#ffffff;
  text-decoration:none;
  padding:16px 40px;
  border-radius:10px;
  font-size:18px;
  font-weight:600;
">
Reset Password
</a>
</td>
</tr>

<!-- Security Info -->
<tr>
<td style="padding:20px 40px;">
<table width="100%" cellpadding="0" cellspacing="0" style="
  background:#F8FAFC;
  border-left:4px solid #DC2626;
  border-radius:10px;
">
<tr>
<td style="padding:20px;">
<h3 style="margin:0 0 12px; color:#DC2626; font-size:18px;">Security Information</h3>
<ul style="margin:0; padding-left:20px; color:#6B7280; line-height:1.8; font-size:15px;">
<li>This recovery code expires in 10 minutes.</li>
<li>If you didn't initiate this request, please change your credentials immediately.</li>
<li>Never share this code with anybody, including HireEdge staff.</li>
</ul>
</td>
</tr>
</table>
</td>
</tr>

<!-- Footer -->
<tr>
<td align="center" style="padding:30px; border-top:1px solid #E5E7EB;">
<p style="margin:0; color:#9CA3AF; font-size:14px;">
© ${new Date().getFullYear()} HireEdge Consulting. All rights reserved.
</p>
<p style="margin:10px 0 0; color:#9CA3AF; font-size:13px;">
If you didn't request this change, please ignore this email.
</p>
</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`;
};