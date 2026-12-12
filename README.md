# JobApplier

JobApplier fills recurring job application fields with information you save in your browser. It can fill contact details, reuse saved answers, and attach your résumé when it recognizes a résumé upload field. You review and submit each application yourself.

## Support JobApplier

If JobApplier helped with your job search, you can [leave a one-time tip on Ko-fi](https://ko-fi.com/jdash42).

**En Colombia 🇨🇴** · Abre Bre-B en tu app bancaria y pega esta llave para enviar un aporte a Davivienda: `jdsan93@hotmail.com`.

## Install on Windows or macOS

These instructions cover desktop Chrome, Microsoft Edge, Opera, and Opera GX. This project currently ships a Chromium build. Safari, Firefox, and mobile browsers are outside its supported scope.

### Build the extension

1. Install the current LTS version of Node.js for your operating system. The installer includes npm. [Node.js downloads](https://nodejs.org/en/download)
2. On the project's GitHub page, click **Code → Download ZIP**, then extract the ZIP.
3. Open **Command Prompt** on Windows or **Terminal** on macOS. Use `cd` to enter the extracted folder containing `package.json`. For example, if you extracted it to Downloads:

   **Windows (Command Prompt)**

   ```bat
   cd /d "%USERPROFILE%\Downloads\JobApplier-main"
   ```

   **macOS (Terminal)**

   ```sh
   cd "$HOME/Downloads/JobApplier-main"
   ```

4. Run these two commands in that folder. The build creates a `dist` folder containing `manifest.json`.

   ```sh
   npm ci
   npm run build
   ```

### Load the extension

1. Open the extensions page for your browser.

   | Browser | Address bar | Browser instructions |
   | --- | --- | --- |
   | Chrome | `chrome://extensions` | [Chrome developer guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked) |
   | Microsoft Edge | `edge://extensions` | [Microsoft Edge developer guide](https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading) |
   | Opera or Opera GX | `opera:extensions` | [Opera developer guide](https://help.opera.com/en/extensions/testing/) |

2. Turn on **Developer mode**, click **Load unpacked** (or **Load Unpacked Extension**), and select the `dist` folder.
3. Keep `dist` in place while the extension is installed. After rebuilding in the same folder, click **Reload** on the JobApplier card and refresh any application tabs that were already open.

## Use JobApplier

1. Open **Options** for JobApplier from your browser's extensions page. Enter the details you want the extension to reuse, optionally choose a résumé file, and click **Save**. Use **Add a question and answer** for recurring questions you want to save separately.
2. Open a job application and click the JobApplier toolbar icon to fill the current page and enable **Auto-mode** for the browser session. To stop Auto-mode, clear the checkbox in the popup and refresh any application tabs that were already open.
3. Review every filled field and attachment before submitting. JobApplier leaves existing answers and fields it cannot confidently match untouched.

## Privacy and permissions

JobApplier saves your profile and résumé in this browser's local extension storage. It requests access to web pages because application forms can appear on many domains. When JobApplier fills a field or attaches a file, that information becomes available to the application website. The **Copy** buttons on the options page use your clipboard.
