(async () => {
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    /**
     * Finds and turns OFF any "Allow...notifications" toggle on the current sub-page
     */
    const silencePage = () => {
        const labels = Array.from(document.querySelectorAll('p.toggle-label'))
            .filter(p => /allow.*notifications/i.test(p.innerText));

        if (labels.length === 0) {
            console.log("   - No matching toggles found on this sub-page.");
            return;
        }

        labels.forEach(label => {
            const labelId = label.parentElement.getAttribute('id');
            const toggleInput = document.querySelector(`input[aria-labelledby="${labelId}"]`);
            const text = label.innerText.trim();

            if (toggleInput && toggleInput.checked) {
                toggleInput.click();
                console.log(`   ✅ Turned OFF: "${text}"`);
            } else if (toggleInput && !toggleInput.checked) {
                console.log(`   ℹ️ Already OFF: "${text}"`);
            } else {
                // Fallback if ID mapping fails
                const fallback = label.closest('.setting-toggle')?.querySelector('input[role="switch"]');
                if (fallback && fallback.checked) {
                    fallback.click();
                    console.log(`   ✅ Turned OFF (fallback): "${text}"`);
                }
            }
        });
    };

    // 1. Identify all notification category links
    const categorySelector = 'a[href*="/mypreferences/d/notification-categories/"]';
    const categories = Array.from(document.querySelectorAll(categorySelector))
        .filter(a => a.innerText.trim().length > 0);

    console.log(`🚀 Found ${categories.length} categories to process.`);

    for (let i = 0; i < categories.length; i++) {
        // Re-query categories each time because the DOM updates when we go back
        const currentCategories = document.querySelectorAll(categorySelector);
        const target = Array.from(currentCategories).find(c => c.innerText.trim() === categories[i].innerText.trim());

        if (target) {
            console.log(`[${i + 1}/${categories.length}] Entering: ${target.innerText.trim()}...`);
            
            target.click();
            await sleep(2500); // Wait for the sub-page to load its Ember components

            silencePage();
            
            await sleep(1000); // Brief pause to ensure settings save
            window.history.back();
            
            console.log(`   ⬅️ Returning to main menu...`);
            await sleep(2500); // Wait for main list to re-appear
        }
    }

    console.log("✨ All done! Your LinkedIn is now significantly quieter.");
})();
