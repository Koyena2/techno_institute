import {NextResponse} from 'next/server';

export type GalleryItem = {
    id: number;
    title: string;
    type: "image" | "video";
    image?: string;
    thumbnail?: string;
    videoUrl?: string;
    category: string;
}

const galleryData: GalleryItem[] = [
    {
        id:1,
        title: "College Campus",
        type: "image",
        image: "/gallery/img.png",
        category: "Campus",
    },
    {
        id:2,
        title: "College Campus",
        type: "image",
        image: "/gallery/img_1.png",
        category: "Campus",
    },
    {
        id:3,
        title: "College Campus",
        type: "image",
        image: "/gallery/img_2.png",
        category: "Campus",
    },
    {
        id:4,
        title: "College Rooms",
        type: "image",
        image: "/gallery/img_3.png",
        category: "Classroom",
    },
    {
        id:5,
        title: "College counselling section",
        type: "image",
        image: "/gallery/img_4.png",
        category: "Counselling room",
    },
    {
        id:6,
        title: "College Library",
        type: "image",
        image: "/gallery/img_5.png",
        category: "Library",
    },
    {
        id:7,
        title: "College Teachers",
        type: "image",
        image: "/gallery/img_6.png",
        category: "Teachers",
    },
    {
        id:8,
        title: "Computer Lab",
        type: "image",
        image: "/gallery/img_7.png",
        category: "Lab",
    },
    {
        id:9,
        title: "College Library",
        type: "image",
        image: "/gallery/img_10.png",
        category: "Library",
    },

    //============= video ===================
    {
        id: 10,
        title: "Campus Tour",
        type: "video",
        thumbnail: "/gallery/thumbnail.png",
        videoUrl: "https://www.youtube.com/embed/ZOTjNNcgG64",
        category: "Video",
    },
    {
        id: 11,
        title: "Techno Engineering Overview",
        type: "video",
        thumbnail: "/gallery/video2.jpg",
        videoUrl: "https://www.youtube.com/embed/13Qwnc1-JNo",
        category: "Video",
    },
];

export async function GET() {
    return NextResponse.json(galleryData);
}