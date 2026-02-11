# Principal Evaluation Form

A web-based evaluation form for school principals (مدير المدرسة) in Saudi Arabia's education system.

## Description

This is a local, standalone version of the Principal Performance Evaluation Form. The form is designed for inputting evaluation data according to approved standards for school principals.

**Page Title (Arabic):** نموذج تقييم أداء مدير المدرسة – صفحة الإدخال

## Features

- ✅ Fully local and offline-capable
- ✅ Right-to-left (RTL) layout for Arabic content
- ✅ Embedded evaluation criteria data
- ✅ Responsive design with Bootstrap RTL
- ✅ Custom Arabic fonts support
- ✅ Print-friendly layout

## Project Structure

```
principal-evaluation-form/
├── index.html                              # Main HTML file
├── principal-evaluation-criteria-help.js   # Helper script for criteria modals
├── css/
│   ├── fonts.css                           # Font definitions
│   └── principal-evaluation.css            # Main stylesheet
├── assets/
│   ├── bootstrap/
│   │   ├── bootstrap.rtl.min.css           # Bootstrap RTL styles
│   │   └── bootstrap.bundle.min.js         # Bootstrap JavaScript
│   ├── fonts/
│   │   ├── Cairo-Regular.woff2
│   │   ├── Tajawal-Regular.woff2
│   │   ├── GESSTwoLight-Light.woff2
│   │   ├── SakkalMajalla.woff2
│   │   └── HelveticaNeueW23forSKY-Reg.woff2
│   └── images/
│       └── logo.png                        # Ministry of Education logo
└── data/
    └── evaluation-criteria.json            # Evaluation criteria data (also embedded in HTML)
```

## Usage

1. Open `index.html` in a modern web browser
2. Fill in the evaluation form with the required information
3. The form includes:
   - Visit information (رقم الزيارة, اسم المدرسة, etc.)
   - Principal evaluation criteria (19 criteria with 5-point scales)
   - Automatic score calculation
   - Help modals for each criterion

## Technical Details

- **Encoding:** UTF-8 for proper Arabic text support
- **Layout:** RTL (Right-to-Left) for Arabic content
- **Framework:** Bootstrap 5 (RTL version)
- **Data Storage:** Evaluation criteria embedded in HTML as JSON
- **Browser Support:** Modern browsers with JavaScript enabled

## Credits

**Original Concept:** مشرفة الإدارة المدرسية  
**Supervisor:** المشرفة أسماء الباتلي

## License

This project is for educational and administrative use within the Saudi Arabian education system.

## Notes

- All assets are stored locally - no internet connection required
- The evaluation criteria JSON is embedded in the HTML for offline functionality
- The form supports local storage for saving progress

