document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const mealContainer = document.getElementById('meal-container');
    const loading = document.getElementById('loading');

    // Fetch initial meal on page load (optional, we can wait for user click too)
    // For a better UX, load one meal right away
    getRandomMeal();

    generateBtn.addEventListener('click', getRandomMeal);

    async function getRandomMeal() {
        // UI reset to loading state
        mealContainer.classList.add('hidden');
        loading.classList.remove('hidden');

        try {
            const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const data = await response.json();
            
            if (data.meals && data.meals.length > 0) {
                // Add a small artificial delay so the loading animation is visible and smooth
                setTimeout(() => {
                    displayMeal(data.meals[0]);
                }, 600);
            } else {
                throw new Error('No meal found in API response');
            }
            
        } catch (error) {
            console.error('Error fetching meal:', error);
            
            loading.classList.add('hidden');
            mealContainer.innerHTML = `
                <div style="padding: 4rem; text-align: center;">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: #ff5252; margin-bottom: 1rem;"></i>
                    <h2 style="color: #2c2c54; margin-bottom: 0.5rem;">Oops! Something went wrong.</h2>
                    <p style="color: #4a4a4a;">We couldn't fetch a recipe right now. Please try again later.</p>
                </div>
            `;
            mealContainer.classList.remove('hidden');
        }
    }

    function displayMeal(meal) {
        // Prepare ingredients array
        const ingredientsHTML = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            
            // Only add if ingredient name exists and is not empty
            if (ingredient && ingredient.trim()) {
                ingredientsHTML.push(`
                    <li>
                        <span class="ingredient-name">
                            <i class="fa-solid fa-check" style="color: var(--primary); font-size: 0.8rem;"></i>
                            ${ingredient}
                        </span>
                        <span class="ingredient-measure">${measure || 'As needed'}</span>
                    </li>
                `);
            } else {
                // Break early if we hit an empty ingredient
                break;
            }
        }

        // Format instructions: split by newlines and wrap in paragraphs
        const formattedInstructions = (meal.strInstructions || '')
            .split(/(?:\r\n|\r|\n)/g)
            .filter(paragraph => paragraph.trim() !== '')
            .map(paragraph => `<p>${paragraph}</p>`)
            .join('');

        // Prepare tags
        const tags = meal.strTags ? meal.strTags.split(',').map(tag => tag.trim()) : [];

        // Build HTML
        const html = `
            <div class="meal-hero">
                <div class="meal-img-wrapper">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                </div>
                <div class="meal-intro">
                    <h2>${meal.strMeal}</h2>
                    
                    <div class="badge-container">
                        ${meal.strCategory ? `<span class="badge"><i class="fa-solid fa-layer-group"></i> ${meal.strCategory}</span>` : ''}
                        ${meal.strArea ? `<span class="badge"><i class="fa-solid fa-earth-americas"></i> ${meal.strArea}</span>` : ''}
                        ${tags.map(tag => `<span class="badge"><i class="fa-solid fa-tag"></i> ${tag}</span>`).join('')}
                    </div>
                    
                    <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--text-main);">
                        Discover an amazing culinary delight from <strong>${meal.strArea || 'around the world'}</strong>. 
                        This <strong>${(meal.strCategory || 'special').toLowerCase()}</strong> recipe will surely satisfy your cravings and impress your guests!
                    </p>
                    
                    ${meal.strYoutube ? `
                        <a href="${meal.strYoutube}" target="_blank" class="youtube-link">
                            <i class="fa-brands fa-youtube"></i> Watch Video Recipe
                        </a>
                    ` : ''}
                </div>
            </div>
            
            <div class="meal-details">
                <!-- Ingredients Section -->
                <div class="ingredients-card">
                    <h3 class="section-title">Ingredients</h3>
                    <ul class="ingredients-list">
                        ${ingredientsHTML.join('')}
                    </ul>
                </div>
                
                <!-- Instructions Section -->
                <div class="instructions-card">
                    <h3 class="section-title">Preparation</h3>
                    <div class="instructions-text">
                        ${formattedInstructions}
                    </div>
                </div>
            </div>
        `;

        // Hide loading and show content
        loading.classList.add('hidden');
        mealContainer.innerHTML = html;
        mealContainer.classList.remove('hidden');
    }
});
