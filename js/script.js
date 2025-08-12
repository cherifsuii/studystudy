document.addEventListener('DOMContentLoaded', () => {
    const coursesData = [
        {
            "title": "Algebra 1",
            "level": "Preparatory Cycle",
            "year": "First Year",
            "semester": "Semester 1",
            "resources": {
                "Courses (French)": [
                    { "name": "Chapter 1", "url": "https://drive.google.com/file/d/1dsPN3UDDSWeWKMxFgZDS--WBQG_uDlU9/view?usp=drive_link" },
                    { "name": "Chapter 2", "url": "https://drive.google.com/file/d/1dsPN3UDDSWeWKMxFgZDS--WBQG_uDlU9/view?usp=drive_link" }
                ],
                "Courses (English)": [
                    { "name": "All Chapters", "url": "https://drive.google.com/drive/folders/1k27NTpAwY1ivkashFYwoYfXPQ9WED93X?usp=drive_link" }
                ],
                "Exams": [
                    { "name": "French Exams", "url": "https://drive.google.com/file/d/1p83jbgXs7d0KNWoBMRIsbdzmNtQLrUCf/view?usp=drive_link" }
                ]
            }
        },
        {
            "title": "Analysis 1",
            "level": "Preparatory Cycle",
            "year": "First Year",
            "semester": "Semester 1",
            "resources": {
                "Courses (French & English)": [
                    { "name": "Chapter 1", "url": "https://drive.google.com/file/d/1p83jbgXs7d0KNWoBMRIsbdzmNtQLrUCf/view?usp=drive_link" }
                ],
                "TD Series": [
                    { "name": "Series 1", "url": "https://drive.google.com/open?id=1-pZg2YaS6LEfl1MQOFbfP-UFx9OoUNfq&usp=drive_copy" }
                ]
            }
        },
        {
            "title": "Physics 1",
            "level": "Preparatory Cycle",
            "year": "First Year",
            "semester": "Semester 1",
            "resources": {
                "Courses (French)": [
                    { "name": "Course Files", "url": "https://drive.google.com/open?id=1gg3N6GJaMsfzmycbBWc1C_xNh9w6B9IY&usp=drive_copy" }
                ]
            }
        }
    ];

    const coursesContainer = document.getElementById('courses-container');
    const searchBar = document.getElementById('search-bar');

    function displayCourses(courses) {
        coursesContainer.innerHTML = '';
        courses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'card';

            let resourcesHtml = '<ul>';
            for (const category in course.resources) {
                resourcesHtml += `<li><strong>${category}:</strong><ul>`;
                course.resources[category].forEach(resource => {
                    resourcesHtml += `<li><a href="${resource.url}" target="_blank">${resource.name}</a></li>`;
                });
                resourcesHtml += '</ul></li>';
            }
            resourcesHtml += '</ul>';

            courseCard.innerHTML = `
                <h3>${course.title}</h3>
                <p>${course.level} - ${course.year} - ${course.semester}</p>
                ${resourcesHtml}
            `;
            coursesContainer.appendChild(courseCard);
        });
    }

    searchBar.addEventListener('keyup', (e) => {
        const searchQuery = e.target.value.toLowerCase();
        const filteredCourses = coursesData.filter(course => {
            return course.title.toLowerCase().includes(searchQuery);
        });
        displayCourses(filteredCourses);
    });

    // Initial display of all courses
    displayCourses(coursesData);
});
