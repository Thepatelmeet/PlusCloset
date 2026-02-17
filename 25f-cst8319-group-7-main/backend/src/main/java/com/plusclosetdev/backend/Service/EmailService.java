/*
 * Filename: EmailService.java
 * purpose: This class is used to handle email sending functionalities 
 *          such as sending verification emails, password reset emails, and 
 *          notification emails.
 * 
 * author: Jeff
 * date: 2024-11-30
 * version: 1.1
 */
package com.plusclosetdev.backend.Service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    /*
     * this email HAS to match the email configured in application.properties
     * spring mail smtp account.
     * In this case, the service being used is SMTP2GO with a single verified email.
     * The VERIFIED email is my school email. (smtp is disabled by my school so i
     * had to go through smtp2go).
     */
    private final String applicationEmailAddress;
    private final String adminEmail;

    /*
     * the @Values coem from the application.properties keys, they were removed
     * prior to the handoff of the project for confidentiality reasons.
     * Please repopulate them with your own email addresses used to sign up for
     * the smtp service of your choosing (I suggest smptp2go, it's free for low usage)
     */
    public EmailService(
            JavaMailSender mailSender,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.main.email}") String applicationEmailAddress) {
        this.mailSender = mailSender;
        this.adminEmail = adminEmail;
        this.applicationEmailAddress = applicationEmailAddress;
    }

    // generic method to send an email
    public void sendEmail(String to, String subject, String body) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(applicationEmailAddress);
        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);
        mailSender.send(message);
    }

    // helper method to send email notification to the admin
    public void sendAdminNotification(String subject, String body) {
        sendEmail(adminEmail, subject, body);
    }

}
