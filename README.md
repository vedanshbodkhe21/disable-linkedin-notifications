# Disable LinkedIn Notifications

A browser JavaScript script that automatically turns off all notification categories in the LinkedIn settings page.

## How to use

1.  Navigate to the [LinkedIn Notification Settings](https://www.linkedin.com/mypreferences/d/categories/notifications) page.
2.  Open your browser's Developer Tools (F12 or Right-click > Inspect).
3.  Go to the **Console** tab.
4.  Copy and paste the code from `script.js` into the console.
5.  Press **Enter**.
6.  The script will iterate through each notification category and disable all "Allow...notifications" toggles.

**Note:** It will take a few minutes to complete as it navigates through each category. Do not close the tab until the console logs "✨ All done!".

## License

MIT
