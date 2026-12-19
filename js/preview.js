async function loadTemplate(file, container) {

    const response = await fetch(file);

    if (!response.ok) {
        console.error("No se pudo cargar:", file);
        return;
    }

    const content = await response.text();

    document.querySelector(container).innerHTML = content;

}


// CARGAR PLANTILLAS

loadTemplate(
    "overall_header.html",
    "#forum-header"
);

loadTemplate(
    "index_body.html",
    "#index-body"
);

loadTemplate(
    "overall_footer_end.html",
    "#forum-footer"
);
