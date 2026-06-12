# Copyright (c) 2026, shankar and contributors
# For license information, please see license.txt

# import frappe


import frappe

def execute(filters=None):

    columns = [
        {
            "label": "Library Member",
            "fieldname": "library_member",
            "fieldtype": "Link",
            "options": "Library Member",
            "width": 200
        },
        {
            "label": "Books Issued",
            "fieldname": "count",
            "fieldtype": "Int",
            "width": 120
        }
    ]

    data = frappe.db.sql("""
        SELECT
            library_member,
            COUNT(*) AS count
        FROM
            `tabLibrary Transaction`
        WHERE
            type='Issue'
        GROUP BY
            library_member
    """, as_dict=True)

    return columns, data