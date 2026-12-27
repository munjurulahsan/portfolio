## Portfolio-Website
Portfolio website built using HTML5, CSS3 and vanilla JavaScript.

<a href="https://munjurulahsan.com" target="_blank">**Visit Now** 🚀</a>


## 📌 Tech Stack
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)
![Java](https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=java&logoColor=white)
![Figma](https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white)
![Adobe Photoshop](https://img.shields.io/badge/adobe%20photoshop-%2331A8FF.svg?style=for-the-badge&logo=adobe%20photoshop&logoColor=white)
![Canva](https://img.shields.io/badge/canva-%2300C4CC.svg?style=for-the-badge&logo=canva&logoColor=white)

### Extras :
Outfit (Google Fonts), light and dark themes, and JSON. No JavaScript libraries.

## ✏️ Editing content
Most content lives in the `data/` folder — edit the JSON and the pages update:

| File | Shows on |
| --- | --- |
| `data/projects.json` | Home (first 4) and the Projects page |
| `data/skills.json` | Moving logo strips (items with an `icon`) and the skill cards (`group` picks the card) |
| `data/articles.json` | Articles page and `articles/post.html?slug=...` |
| `data/testimonials.json` | Home testimonials (hidden while empty) |
| `data/pricing.json` | Home pricing (hidden while empty) |
| `data/faq.json` | Home FAQ |

The navbar, footer, call-to-action block and contact details (email, phone, LinkedIn, X) are defined once in
`assets/js/script.js` (`site` object and templates), so every page stays in sync.

In `data/projects.json`, `image` is a path inside `assets/images/`. Leave it out and the card shows text only.
Put a real URL in `links.view` and the project becomes a link.

Example article:
```json
{
  "slug": "my-first-post",
  "title": "My first post",
  "excerpt": "One-line summary.",
  "category": "Web",
  "readTime": "3 min read",
  "date": "2026-10-25",
  "cover": "assets/images/articles/my-first-post.jpg",
  "content": ["First paragraph.", "Second paragraph."]
}
```

## 📌 Munjurul Ahsan Munna 🙈 :
![Munjurul Ahsan Munna](./assets/images/munna/banner.webp)


<h2>📬 Contact</h2>

Feel free to reach me through the below handles if you'd like to contact me.

[![linkedin](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/munjurul-ahsan/)
[![instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/munjurul.ahsan)
