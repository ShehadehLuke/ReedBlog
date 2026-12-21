import { MailchimpClient } from "@mailchimp-dev/mailchimp-marketing";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { email } = await request.json();
    const client = new MailchimpClient({
        token: process.env.CHIMP_API_KEY ?? '',
    });
    try {
        await client.lists.createMember({
            listId: process.env.CHIMP_LIST_ID ?? '',
            emailAddress: email,
            status: 'subscribed',
        });
        return NextResponse.json({ message: 'Member added to mailing list' }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to add member to mailing list', details: error }, { status: 500 });
    }
}