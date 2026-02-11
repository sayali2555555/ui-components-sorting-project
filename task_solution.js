let components = [
    { name: 'Footer', priority: 3 },
    { name: 'Header', priority: 1 },
    { name: 'Sidebar', priority: 1 }
];

components.sort((a, b) =>
    a.priority - b.priority || a.name.localeCompare(b.name)
);

console.log(components);
