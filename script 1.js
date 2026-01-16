// Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Variables
        const searchInput = document.getElementById('searchInput');
        const clearBtn = document.getElementById('clearBtn');
        const results = document.getElementById('results');
        const resultsList = document.getElementById('resultsList');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const allProducts = document.querySelectorAll('.product-card');
        const allSections = document.querySelectorAll('.category-section');

        let currentFilter = 'all';
        let searchActive = false;

        // Gestion de la recherche
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 0) {
                clearBtn.classList.add('show');
                searchActive = true;
                showSuggestions(query);
            } else {
                clearBtn.classList.remove('show');
                results.classList.remove('show');
                searchActive = false;
                applyFilter(currentFilter);
            }
        });

        clearBtn.addEventListener('click', function() {
            searchInput.value = '';
            clearBtn.classList.remove('show');
            results.classList.remove('show');
            searchActive = false;
            applyFilter(currentFilter);
            searchInput.focus();
        });

        // Afficher les suggestions
        function showSuggestions(query) {
            query = query.toLowerCase();
            let foundProducts = [];

            allProducts.forEach(product => {
                const name = product.dataset.name.toLowerCase();
                const description = product.querySelector('p').textContent.toLowerCase();
                
                if (name.includes(query) || description.includes(query)) {
                    foundProducts.push(product);
                }
            });

            displaySearchResults(foundProducts, query);
        }

        // Afficher les résultats de recherche (suggestions)
        function displaySearchResults(products, query) {
            resultsList.innerHTML = '';

            if (products.length === 0) {
                resultsList.innerHTML = '<div class="no-results">❌ Aucun produit trouvé. Ce produit n\'existe pas dans notre menu.</div>';
            } else {
                products.forEach(product => {
                    const div = document.createElement('div');
                    div.className = 'result-item';
                    
                    const name = product.dataset.name;
                    const description = product.querySelector('p').textContent;
                    const price = product.querySelector('.product-price').textContent;
                    
                    const regex = new RegExp(`(${query})`, 'gi');
                    const highlightedName = name.replace(regex, '<strong>$1</strong>');
                    const highlightedDesc = description.replace(regex, '<strong>$1</strong>');
                    
                    div.innerHTML = `
                        <div style="font-weight: 600; color: #648350; margin-bottom: 5px;">
                            ${highlightedName}
                        </div>
                        <div style="font-size: 14px; color: #666; margin-bottom: 5px;">
                            ${highlightedDesc}
                        </div>
                        <div style="font-weight: 700; color: #aac598;">
                            ${price}
                        </div>
                    `;
                    
                    // Quand on clique sur une suggestion
                    div.addEventListener('click', function() {
                        selectProduct(product);
                    });
                    
                    resultsList.appendChild(div);
                });
            }

            results.classList.add('show');
        }

        // Sélectionner un produit depuis les suggestions
        function selectProduct(product) {
            // Masquer la liste de suggestions
            results.classList.remove('show');
            
            // Cacher tous les produits et sections
            allSections.forEach(section => section.classList.add('hidden'));
            allProducts.forEach(p => p.classList.add('hidden'));
            
            // Afficher uniquement le produit sélectionné
            product.classList.remove('hidden');
            const section = product.closest('.category-section');
            section.classList.remove('hidden');
            
            // Mettre en évidence le produit
            setTimeout(() => {
                product.scrollIntoView({ behavior: 'smooth', block: 'center' });
                product.style.boxShadow = '0 0 40px rgba(100, 131, 80, 0.6)';
                product.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    product.style.boxShadow = '';
                    product.style.transform = '';
                }, 2500);
            }, 300);
        }

        // Gestion des filtres par catégorie
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                if (searchActive) {
                    searchInput.value = '';
                    clearBtn.classList.remove('show');
                    results.classList.remove('show');
                    searchActive = false;
                }

                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.dataset.filter;
                currentFilter = filter;
                applyFilter(filter);
            });
        });

        // Appliquer un filtre
        function applyFilter(filter) {
            // D'abord cacher tout
            allSections.forEach(section => section.classList.add('hidden'));
            allProducts.forEach(product => product.classList.add('hidden'));

            if (filter === 'all') {
                // Afficher tout
                allSections.forEach(section => section.classList.remove('hidden'));
                allProducts.forEach(product => product.classList.remove('hidden'));
            } else {
                // Afficher uniquement la catégorie sélectionnée
                allSections.forEach(section => {
                    if (section.dataset.category === filter) {
                        section.classList.remove('hidden');
                        // Afficher tous les produits de cette section
                        section.querySelectorAll('.product-card').forEach(product => {
                            product.classList.remove('hidden');
                        });
                    }
                });
            }
        }

        // Animation au scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature-card, .product-card').forEach(el => {
            observer.observe(el);
        });