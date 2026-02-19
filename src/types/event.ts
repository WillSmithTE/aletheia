import { Topic } from "./Topic";

interface Event {
    badge: string;
    name: string;
    description: string;
    location: string;
    startDate: Date;
    endDate: Date;
    mainTopic: Topic;
    filterTopics: Topic[] | [];
}

export type FullEventResponse = Event & {
    sentences: any[]; //to do: Improve Types
    verificationRequests: any[]; //to do: Improve Types
};
