const Handlebars = require('handlebars');

module.exports = {
    register: function(hbs) {
        // If helper
        hbs.registerHelper('if', function(conditional, options) {
            if (conditional) {
                return options.fn(this);
            } else {
                return options.inverse(this);
            }
        });

        // Unless helper
        hbs.registerHelper('unless', function(conditional, options) {
            if (!conditional) {
                return options.fn(this);
            } else {
                return options.inverse(this);
            }
        });

        // Each helper
        hbs.registerHelper('each', function(context, options) {
            if (!context || typeof context !== 'object') return '';
            
            let ret = '';
            for (let i = 0; i < context.length; i++) {
                ret += options.fn(context[i]);
            }
            return ret;
        });

        // Section helper
        hbs.registerHelper('section', function(title, options) {
            const sectionId = title.toLowerCase().replace(/\s+/g, '-');
            return `<section id="${sectionId}" class="resume-section">
                <div class="section-header">
                    <h2 class="section-title">${title}</h2>
                    <div class="section-line"></div>
                </div>
                <div class="section-content">
                    ${options.fn(this)}
                </div>
            </section>`;
        });

        hbs.registerHelper('multiply', function(a, b) {
            return a * b;
        });

        hbs.registerHelper('skillLevel', function(level) {
            const percentage = level * 25;
            return new hbs.SafeString(`
                <div class="skill-progress">
                    <div class="progress-bar" style="width: ${percentage}%"></div>
                </div>
            `);
        });

        // Language proficiency bar
        hbs.registerHelper('proficiencyBar', function(percentage) {
            return new hbs.SafeString(`
                <div class="proficiency-bar">
                    <div class="proficiency-fill" style="width: ${percentage}%"></div>
                </div>
            `);
        });

        hbs.registerHelper('join', function(array, separator) {
            if (!array || !Array.isArray(array)) return '';
            return array.join(separator);
        });

        hbs.registerHelper('lookup', function(context, index) {
            return context[index];
        });

        // Format date
        hbs.registerHelper('formatYear', function(year) {
            return year;
        });

        // Check if array has items
        hbs.registerHelper('hasItems', function(array, options) {
            if (array && array.length > 0) {
                return options.fn(this);
            }
            return options.inverse(this);
        });

        // Equality helper
        hbs.registerHelper('eq', function(a, b) {
            return a === b;
        });

        // Range helper for loops
        hbs.registerHelper('range', function(n, block) {
            let accum = '';
            for(let i = 0; i < n; ++i) {
                accum += block.fn(i);
            }
            return accum;
        });
    }
};