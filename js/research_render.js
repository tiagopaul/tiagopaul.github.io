// =============================================================
// RENDERER: builds every paper card from PAPERS (papers.js)
// Runs immediately, so the cards exist before card_flags.js
// and the DOMContentLoaded listeners run.
// =============================================================
(function () {
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const BIB_MONTHS = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    const MY_BIB_NAME = "Pa{\\'u}l, Tiago";

    const icon = (name, cls) =>
        `<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true"><use href="#${name}"/></svg>`;

    function listNames(names) {
        if (names.length <= 1) return names.join('');
        return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
    }

    function authorsHTML(p) {
        const co = p.coauthors || [];
        if (co.length === 0) {
            return `${icon('icon-user', 'author-icon')}<span>Solo-authored</span>`;
        }
        const names = co.map(c => c.url ? `<a href="${c.url}" target="_blank">${c.name}</a>` : c.name);
        return `${icon('icon-users', 'author-icon')}<span>with ${listNames(names)}</span>`;
    }

    function flagHTML(p) {
        if (!p.flag) return '';
        const [y, m] = p.flag.date.split('-').map(Number);
        return `
                <span class="flag-wrap">
                    <span class="flag" role="button" tabindex="0" aria-expanded="false" data-flag-date="${p.flag.date}">${p.flag.label} ${icon('icon-info', 'flag-icon')}</span>
                    <span class="flag-note"><b>${p.flag.label} ${MONTHS[m - 1]} ${y}</b>${p.flag.note}</span>
                </span>`;
    }

    function filesHTML(p) {
        return p.files.map((f, i) =>
            `<a href="${f.href}" target="_blank" class="btn${i === 0 ? ' btn-main' : ''}">${icon(f.type === 'slides' ? 'icon-slides' : 'icon-doc', 'btn-icon')}${f.label}</a>`
        ).join('\n');
    }

    function toggleHTML(target, label) {
        return `<button type="button" class="btn-toggle" data-target="${target}" aria-expanded="false">${label} <span class="chevron" aria-hidden="true">▾</span></button>`;
    }

    function bibtex(p) {
        const authors = [MY_BIB_NAME, ...(p.coauthors || []).map(c => c.bib || c.name)].join(' and ');
        return `@unpublished{paul${p.year}${p.id},
  author = {${authors}},
  title  = {${p.title}},
  year   = {${p.year}},
  month  = ${BIB_MONTHS[p.month - 1]},
  note   = {Working paper}
}`;
    }

    function paperHTML(p) {
        const hasPres = p.presentations && p.presentations.length > 0;

        const toggles = [
            toggleHTML(`abstract-${p.id}`, 'Abstract'),
            hasPres ? toggleHTML(`presentations-${p.id}`, 'Presentations') : '',
            toggleHTML(`bibtex-${p.id}`, 'BibTeX')
        ].join('\n');

        const presPanel = hasPres ? `
            <div class="course-panel" id="presentations-${p.id}">
                <ul class="presentations-inline">
                    ${p.presentations.map(pr =>
                        `<li><span class="pres-date">${pr.date}</span><span class="pres-event"><a href="${pr.url}" target="_blank">${pr.name}</a>${pr.host ? `<span class="pres-host"><span class="pres-sep"> · </span>${pr.host}</span>` : ''}</span><span class="pres-loc">${pr.city}${pr.country ? ', ' + pr.country : ''}</span></li>`
                    ).join('\n')}
                </ul>
            </div>` : '';

        return `
        <section class="course-box has-tags" data-tags="${p.fields.join(',')}" data-subfields="${p.subfields.join(',')}" data-title="${p.title}">
            <div class="course-body">
                <div class="course-university">
                    <span class="course-role${p.statusClass ? ' ' + p.statusClass : ''}">${p.status}</span>
                    <span class="course-date">${MONTHS[p.month - 1].toUpperCase()} ${p.year}</span>
                    ${flagHTML(p)}
                </div>

                <h2 class="course-name"><a href="${p.files[0].href}" target="_blank">${p.title}</a></h2>

                <p class="course-authors">${authorsHTML(p)}</p>

                <div class="course-buttons">
                    <div class="btn-group btn-files">${filesHTML(p)}</div>
                    <span class="btn-divider" aria-hidden="true"></span>
                    <div class="btn-group btn-panels">${toggles}</div>
                </div>
            </div>

            <div class="course-panel" id="abstract-${p.id}">
                <p>${p.abstract}</p>
            </div>
            ${presPanel}
            <div class="course-panel course-panel-bibtex" id="bibtex-${p.id}">
                <button type="button" class="btn-copy" data-target="bibtex-content-${p.id}">Copy</button>
<pre id="bibtex-content-${p.id}">${bibtex(p)}</pre>
            </div>

            <div class="course-topics">
                ${p.tags.map(t => `<span class="tag">${t}</span>`).join('\n')}
            </div>
        </section>`;
    }

    document.getElementById('papers').innerHTML = SECTIONS.map(s => {
        const ps = PAPERS.filter(p => p.section === s.key);
        return ps.length ? `<h1>${s.title}</h1>` + ps.map(paperHTML).join('') : '';
    }).join('');
})();
