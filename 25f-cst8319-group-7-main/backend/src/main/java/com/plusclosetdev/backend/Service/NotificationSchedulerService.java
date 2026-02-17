/*
 * File name: NotificationSchedulerService.java
 * purpose: This class is responisible for checking the email notification
 *          tables periodically to cleanup and sending notification emails 
 *          to users for any records with a pending status.
 * 
 * author: Jeff
 * date: 2024-10-10
 * version: 1.0
 */

package com.plusclosetdev.backend.Service;

import org.springframework.scheduling.annotation.Scheduled;

public class NotificationSchedulerService {

    // private final ListingNotificationService listingNotificationService;
    // private final AuthenticationService authenticationService;

    // public NotificationSchedulerService(ListingNotificationService listingNotificationService, AuthenticationService authenticationService) {
    //     this.listingNotificationService = listingNotificationService;
    //     this.authenticationService = authenticationService;
    // }

    // @Scheduled(fixedRate = 3600000) // Runs every hour
    // public void processPendingNotifications() {
    //     listingNotificationService.getPendingNotifications();
    // }

    // @Scheduled(fixedRate = 86400000) // Runs every 24 hours
    // public void processPendingUserNotifications() {
    //     authenticationService.getPendingUserNotifications();
    // }
}
