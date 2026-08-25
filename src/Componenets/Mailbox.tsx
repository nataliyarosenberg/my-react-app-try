// if simple condition use &&
interface MailboxProps{
    username: string;
    messages: string[];
}

export default function Mailbox({ username, messages }: MailboxProps) {
    return (
        <>
            <p>Hellow {username}</p>
            {messages.length > 0 && (
                <p>You have {messages.length} unread messages</p>
            )}

        </>

    );
};

// if we need to chose between two options use Ternary operator ? :

interface MailboxProps{
    username: string;
    unreadMessages: string[];
}
export default function Mailbox({ username, unreadMessages }: MailboxProps) {
    return (
        <>
            <p>Hello {username}</p>
            <p>
                {unreadMessages.length > 0 ? `You have {unreadMessages.length} unread messages` : "No unread messages"}
            </p>
        </>
    );
}
 
// or if the result is not a simple string, but a different structure, write :

interface MailboxProps{
    username: string;
    messages: string[];
}

export default function Mailbox({ username, messages }: MailboxProps) {
    return (
        <>
            <p>Hello {username}</p>
            {messages.length > 0 ? (
                <>
                    <p>
                        You have {messages.length} unread messages
                    </p>
                    <p>Check your inbox to read them!</p>
                    <button>Open inbox</button>
                </>
            ) : (
                <p>No unread messages</p>
            )}
        </>
    );
}