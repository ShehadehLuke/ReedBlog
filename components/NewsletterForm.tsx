'use client'

export default function NewsletterForm() {
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const email = formData.get('email') as string;
        const response = await fetch('/api/mailing/add_member', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
        if (!response.ok) {
            throw new Error('Failed to add member to mailing list');
        }
    };
    return (
        <div>
            <h2 className="text-2xl font-bold text-center">Subscribe to my newsletter</h2>
            <form className="flex flex-row gap-2" onSubmit={handleSubmit}>
                <input className="border-3 border-primary rounded-md p-2" type="email" placeholder="Email" name="email" />
                <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors" type="submit">Subscribe</button>
            </form>
        </div>
    )
}