(function initializeStoreDescriptionEditor() {
  const textarea = document.querySelector('form.editor textarea[name="description"][data-ckeditor]');
  if (!textarea) return;

  if (!window.ClassicEditor) {
    console.error("CKEditor failed to load. The store description will remain a textarea.");
    return;
  }

  window.ClassicEditor.create(textarea, {
    toolbar: {
      items: [
        "heading",
        "|",
        "bold",
        "italic",
        "link",
        "bulletedList",
        "numberedList",
        "|",
        "blockQuote",
        "insertTable",
        "undo",
        "redo",
      ],
      shouldNotGroupWhenFull: true,
    },
    table: {
      contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"],
    },
  }).then((editor) => {
    textarea.form?.addEventListener("submit", () => editor.updateSourceElement());
  }).catch((error) => {
    console.error("CKEditor initialization failed.", error);
  });
})();
