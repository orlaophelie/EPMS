export const config = {
  employees: {
    endpoint: "/employees",
    fields: ["name", "email", "department", "position"],
  },
  departments: {
    endpoint: "/departments",
    fields: ["name", "description"],
  },
  salaries: {
    endpoint: "/salaries",
    fields: ["employee", "amount", "month"],
  },
};
