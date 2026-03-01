(async () => {
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    /**
     * Polls the DOM until a selector matches or a timeout occurs.
     */
    const waitForSelector = async (selector, timeout = 5000) => {
        const start = Date.now();
        while (Date.now() - start < timeout) {
            if (document.querySelector(selector)) return true;
            await sleep(100);
        }
        return false;
    };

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
            // Wait for sub-page elements (like toggles or the back button) to appear
            await waitForSelector('p.toggle-label, .settings-sub-header');
            await sleep(500); // Small buffer for Ember to stabilize

            silencePage();
            
            await sleep(300); // Brief pause to ensure settings save
            window.history.back();
            
            console.log(`   ⬅️ Returning to main menu...`);
            // Wait for the category list to re-appear
            await waitForSelector(categorySelector);
            await sleep(500); // Small buffer for the list to be interactable
        }
    }

    console.log("✨ All done! Your LinkedIn is now significantly quieter.");
})();
