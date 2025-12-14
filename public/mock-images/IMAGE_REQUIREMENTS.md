# Image Requirements for ClaimsIQ Demo

All images will be automatically cropped/fitted via CSS. Any resolution works, but higher is better for retina displays.

---

## 📁 Folder: `evidence/`

Damage evidence photos for claims. These appear in claim detail views.

| Filename       | Description              | Suggested Content               |
| -------------- | ------------------------ | ------------------------------- |
| `damage-1.jpg` | Damaged package exterior | Crushed/dented cardboard box    |
| `damage-2.jpg` | Damaged contents         | Broken item inside packaging    |
| `damage-3.jpg` | Water damage             | Wet/stained package or contents |
| `damage-4.jpg` | Torn packaging           | Ripped open box or envelope     |
| `damage-5.jpg` | Label damage             | Torn/unreadable shipping label  |
| `damage-6.jpg` | Crush damage             | Flattened or compressed package |
| `damage-7.jpg` | Puncture                 | Hole or puncture in package     |
| `damage-8.jpg` | General damage           | Any damaged package photo       |

---

## 📁 Folder: `delivery-proof/`

Delivery confirmation photos. These appear in admin claim workspace.

| Filename      | Description         | Suggested Content             |
| ------------- | ------------------- | ----------------------------- |
| `proof-1.jpg` | Front door delivery | Package on doorstep/porch     |
| `proof-2.jpg` | Mailroom delivery   | Package in apartment mailroom |
| `proof-3.jpg` | Signed delivery     | POD signature or confirmation |

---

## 📁 Folder: `avatars/`

User profile photos. These appear in navigation and messages.

| Filename       | Description   | Suggested Content                 |
| -------------- | ------------- | --------------------------------- |
| `customer.jpg` | Customer user | Professional headshot, any gender |
| `shipper.jpg`  | Shipper user  | Business professional headshot    |
| `admin.jpg`    | Admin user    | Professional headshot             |
| `support.jpg`  | Support agent | Friendly professional headshot    |

---

## 📁 Folder: `testimonials/`

Testimonial section on homepage.

| Filename            | Description     | Suggested Content           |
| ------------------- | --------------- | --------------------------- |
| `testimonial-1.jpg` | Sarah Chen      | Female professional, ~35-45 |
| `testimonial-2.jpg` | Marcus Johnson  | Male professional, ~40-50   |
| `testimonial-3.jpg` | Emily Rodriguez | Female professional, ~30-40 |

---

## 📁 Folder: `features/`

Feature illustrations for homepage (optional but nice).

| Filename                  | Description              | Suggested Content                       |
| ------------------------- | ------------------------ | --------------------------------------- |
| `customer-experience.jpg` | Customer portal feature  | Happy customer, mobile app, or package  |
| `admin-automation.jpg`    | Admin automation feature | Dashboard, workflow, or robot/AI visual |
| `evolution-engine.jpg`    | Evolution engine feature | Charts, growth, or improvement visual   |

---

## Notes

- **Format**: JPG or PNG (JPG preferred for photos, PNG for graphics with transparency)
- **Minimum size**: 400x400px for avatars, 800x600px for other images
- **Aspect ratio**: Any - CSS will handle cropping via `object-fit: cover`
- **Fallback**: If an image is missing, a placeholder will show

---

## Quick Start

1. Add your images to the folders above
2. Use the exact filenames listed
3. Refresh the app - images will appear automatically
