export default function MapSection() {
    return (
        <section className="w-full bg-gray-100">
            <div className="w-full h-[400px]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.194265432211!2d88.63686547530038!3d22.82176412321678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8b00eb018891b%3A0xf1112c5b133f79bf!2sTechno%20Engineering%20College%20Banipur!5e0!3m2!1sen!2sin!4v1737489000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </section>
    );
}
