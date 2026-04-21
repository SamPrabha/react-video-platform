import userImg from "../assets/images/user.png";
import { useTheme } from "../Utils/ThemeContext";

const commentsData = [
    {
        id: 1,
        name: "Rahul Sharma",
        text: "This tutorial cleared all my doubts about React recursion. Amazing explanation!",
        replies: [
            {
                id: 2,
                name: "Neha Verma",
                text: "Same here! The nested comments example was very helpful.",
                replies: [
                    {
                        id: 3,
                        name: "Amit Patel",
                        text: "Recursion finally makes sense to me now 😄",
                        replies: []
                    }
                ]
            },
            {
                id: 4,
                name: "Sanya Kapoor",
                text: "Can you also make one on performance optimization?",
                replies: []
            }
        ]
    },
    {
        id: 5,
        name: "Vikash Singh",
        text: "One of the best explanations on YouTube. Subscribed!",
        replies: []
    },
    {
        id: 6,
        name: "Priyanka Das",
        text: "I tried implementing this but facing some issues.",
        replies: [
            {
                id: 7,
                name: "Karan Mehta",
                text: "What issue are you facing?",
                replies: [
                    {
                        id: 8,
                        name: "Priyanka Das",
                        text: "My replies are not rendering properly inside map.",
                        replies: [
                            {
                                id: 9,
                                name: "Karan Mehta",
                                text: "Check if you are returning inside map function.",
                                replies: [
                                    {
                                        id: 10,
                                        name: "Ankit Roy",
                                        text: "Yes! That mistake happens often.",
                                        replies: []
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 11,
        name: "Mohit Arora",
        text: "Can someone explain why we need keys in map?",
        replies: [
            {
                id: 12,
                name: "Ritika Jain",
                text: "Keys help React identify which items changed.",
                replies: [
                    {
                        id: 13,
                        name: "Mohit Arora",
                        text: "Got it, thanks!",
                        replies: []
                    }
                ]
            }
        ]
    },
    {
        id: 14,
        name: "Sneha Kulkarni",
        text: "Please upload more advanced React content!",
        replies: []
    }
];

const Comment = ({ data }) => {
    const { name, text, replies } = data;
    const { isDark } = useTheme();

    return (
        <div className="flex py-2">
            <div className="justify-center py-2">
                <img src={userImg} alt="user-avatar" className="w-8 h-8" />
            </div>
            <div className="px-2">
                <p><span className="font-bold">Name</span> : {name}</p>
                <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                    <span className="font-bold">Comment</span> : {text}
                </p>
            </div>
        </div>
    )
}

const CommentsList = ({ data }) => {
    const { isDark } = useTheme();

    return (
        data.map((comment) =>
            <div key={comment.id}>
                <Comment data={comment} />
                <div className={`pl-4 ml-4 border-l-2 ${isDark ? 'border-l-gray-600' : 'border-l-gray-200'}`}>
                    <CommentsList data={comment.replies} />
                </div>
            </div>
        )
    )
}

export const Comments = () => {
    const { isDark } = useTheme();

    return (
        <div className={`py-2 transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <h1 className="text-lg font-bold">Comments :</h1>
            <CommentsList data={commentsData} />
        </div>
    )
}
