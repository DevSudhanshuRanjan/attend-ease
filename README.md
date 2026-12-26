# AttendEase

See how many classes you need to attend to reach 75% in each subject. Enter your attendance counts in [AttendEase](https://atttendease.netlify.app/) and download a PDF with the current percentages and the next target for each course.

![AttendEase showing two subjects and the Generate PDF button](docs/screenshots/home.png)

## Make an attendance report

1. Enter a subject name. Under **Classes Taken**, enter how many sessions you attended. Under **Sessions Held**, enter the total number taught.
2. Choose **Add Subject**. Repeat for each course, using a different name for each one.
3. Use the pencil to change a row and choose **Update Subject**. The **×** removes a row.
4. Choose **Generate PDF** to save `Attendance_Summary.pdf`.

### Read the numbers

If you attended 14 of 20 classes, your attendance is 70%. Attend the next four and you’ll have 18 out of 24, exactly 75%. The report counts each extra class in both the numerator and denominator. If you already meet the target, **More Sessions Needed** is zero.

## Where your attendance goes

The app keeps the subject list in `localStorage` in this browser and builds the PDF with jsPDF. Clearing site data removes the saved rows. A PDF you’ve already downloaded stays on your device.

## Run locally

Use Node.js 22.18 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) or the URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the latest production build locally |
