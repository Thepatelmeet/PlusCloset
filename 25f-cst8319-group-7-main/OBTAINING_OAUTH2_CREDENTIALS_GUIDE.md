# Documentation for obtaining Oauth2 credentials

In order to use Sign up with Google function, you will need to obtain Google OAuth 2.0 Client ID and Client Secret. Here is a detailed guide on how to obtain this information.


## Step 1 — Sign in to Google Cloud Console

Visit the Google Cloud Console:
https://console.cloud.google.com

Log in with your Google Account.



## Step 2 — Create a Project

In the top navigation bar, click the 'Select a project' dropdown menu.

Click New Project.

Enter a project name(any name you would like) → click Create.

After creation, select the project so it becomes active.



## Step 3 — Configure the OAuth Consent Screen

Before creating OAuth credentials, you must set up the consent screen that users will see when signing in.

Go to APIs & Services → OAuth consent screen.

Choose External (for general public apps) 

Fill in required information:

App name

User support email

Developer contact email

(Optional but recommended) Add:

App logo

Application homepage URL

Privacy policy URL

Terms of service URL

Add scopes (You can add scopes later too.) → select all listed ones

Add Test users (required if the app is External and not yet published).

Click Save and Continue until the setup is complete.



## Step 4 — Create OAuth 2.0 Credentials (Web Application)

This is the part where you obtain the Client ID and Client Secret for your web app.

Navigate to APIs & Services → Credentials.

Click Create Credentials (top of the page).

Select OAuth client ID.

For Application type, choose Web application.

Google will now ask for origins and redirect URIs.



## Step 5 — Copy Your Client ID and Client Secret

A popup will appear showing:

Client ID

Client Secret

You can also click Download JSON to save the credentials securely.



## Step 6 — Go to \25f-cst8319-group-7\backend\resources\application.properties,
and paste your client ID and client Secrete in this part of the code:

spring.security.oauth2.client.registration.google.client-id=
spring.security.oauth2.client.registration.google.client-secret=