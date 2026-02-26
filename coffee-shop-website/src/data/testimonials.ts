export interface Testimonial {
    id: number;
    name: string;
    role: string;
    comment: string;
    rating: number;
}

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Rina Hartono",
        role: "Food Blogger",
        comment:
            "Kopinya juara! Suasana cafe-nya cozy banget, cocok buat kerja atau nongkrong. Cappuccino-nya the best di kota ini!",
        rating: 5,
    },
    {
        id: 2,
        name: "Budi Santoso",
        role: "Mahasiswa",
        comment:
            "Tempat favorit buat ngerjain tugas. WiFi kenceng, kopi enak, dan harganya ramah di kantong mahasiswa.",
        rating: 5,
    },
    {
        id: 3,
        name: "Dewi Lestari",
        role: "Digital Nomad",
        comment:
            "Sering WFC di sini. Menu makanannya enak-enak, dan barista-nya ramah. Highly recommended!",
        rating: 4,
    },
    {
        id: 4,
        name: "Arif Prasetyo",
        role: "Coffee Enthusiast",
        comment:
            "V60 Pour Over-nya bikin nagih. Biji kopi single origin-nya selalu fresh. Tempat terbaik untuk pecinta kopi!",
        rating: 5,
    },
];
