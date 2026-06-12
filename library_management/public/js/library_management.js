// Global Desk JS

frappe.ready(() => {
    console.log("Library Management Loaded");
});

// Show welcome message once per session
if (!sessionStorage.getItem("library_loaded")) {
    sessionStorage.setItem("library_loaded", "true");

    frappe.after_ajax(() => {
        frappe.show_alert({
            message: __("Library Management System Loaded"),
            indicator: "green"
        });
    });
}