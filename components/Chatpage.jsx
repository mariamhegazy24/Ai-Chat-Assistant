

import React, { useState, useRef, useEffect } from "react";
import {
    Box,
    VStack,
    HStack,
    Input,
    Button,
    Text,
    Center,
    Icon,
    Heading,
    Spinner,
} from "@chakra-ui/react";
import { IoSend, IoChatboxOutline } from "react-icons/io5";
import axios from "axios";


const MessageBubble = ({ message }) => {
    const isUser = message.role === "user";
    const bgColor = isUser ? "#005AE0" : "#262626";
    const textColor = "white";
    const borderColor = "#333";

    return (
        <HStack justifyContent={isUser ? "flex-end" : "flex-start"} w="100%">
            <Box
                bg={bgColor}
                color={textColor}
                px={4}
                py={2}
                borderRadius="xl"
                maxW={{ base: "90%", md: "70%" }}
                shadow="md"
                border={isUser ? "none" : `1px solid ${borderColor}`}
            >
                {message.content}
            </Box>
        </HStack>
    );
};

//  (Start Conversation)
const StartScreen = () => {
    return (
        <Center flex="1" flexDirection="column" p={4} textAlign="center">
            <Box p={8} borderRadius="full" bg="rgb(235, 242, 254)" mb={4}>
                <Icon as={IoChatboxOutline} w={10} h={10} color="#005AE0" />
            </Box>
            <Heading size="lg" mb={2}>
                Start a Conversation
            </Heading>
            <Text color="gray.400" maxW="400px">
                Ask me anything! I'm here to help with your questions, ideas, or just to chat.
            </Text>
        </Center>
    );
};

export default function Chatpage() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef();

    // auto scroll
    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // save history when new chat starts
    useEffect(() => {
        if (messages.length === 1 && messages[0].role === "user") {
            const history = JSON.parse(localStorage.getItem("chat_history") || "[]");
            history.unshift({
                title:
                    messages[0].content.slice(0, 30) +
                    (messages[0].content.length > 30 ? "..." : ""),
                id: Date.now(),
            });
            localStorage.setItem("chat_history", JSON.stringify(history));
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input || isLoading) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const res = await axios.post("http://localhost:3001/api/chat", {
                messages: [...messages, userMessage],
            });

            const botMessage = res.data.choices
                ? res.data.choices[0].message
                : res.data;

            setMessages((prev) => [...prev, botMessage]);
        } catch (err) {
            console.error(err);
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "something wrong , please try again!" },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <VStack h="100%" spacing={0} p={{ base: 2, md: 4 }} bg="white">

            <Box flex="1" overflowY="auto" w="100%" p={4}>
                {messages.length === 0 ? (
                    <StartScreen />
                ) : (
                    <VStack spacing={3} align="stretch">
                        {messages.map((m, i) => (
                            <MessageBubble key={i} message={m} />
                        ))}

                        {isLoading && (
                            <HStack justifyContent="flex-start" w="100%">
                                <Box
                                    //   bg="#262626"
                                    px={4}
                                    py={2}
                                    borderRadius="xl"
                                    shadow="md"
                                //   border="1px solid #333"
                                >
                                    <Spinner size="sm" mr={2} />
                                    <Text as="span" color="black">
                                        typing...
                                    </Text>
                                </Box>
                            </HStack>
                        )}
                        <div ref={scrollRef} />
                    </VStack>
                )}
            </Box>


            <Box
                w="100%"
                p={4}
                borderTop="1px solid"
                borderColor="gray.200"
                bg="white"
            >
                <HStack w="100%" maxW="800px" mx="auto" bg="white" borderRadius="xl" p={1} border={" 1px solid "} borderColor={"gray.200"} _focusWithin={{
                    border: "3px solid",
                    borderColor: "blue.500", 
                }}
                >
                    <Input
                        placeholder="Type your message... (Shift+Enter for new line)"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                        variant="unstyled"
                        p={3}
                        flex="1"
                        color="black"
                        _placeholder={{ color: "gray.500" }}
                        disabled={isLoading}


                    />
                    <Button
                        onClick={handleSend}
                        colorScheme="blue"
                        aria-label="Send message"
                        isDisabled={!input.trim() || isLoading}
                        isLoading={isLoading}
                        // variant="ghost"
                        p={0}
                        w="45px"
                        h="45px"
                        borderRadius="lg"
                        bg={"rgb(79, 143, 246)"}

                    >
                        <Icon as={IoSend} w={5} h={5} />
                    </Button>
                </HStack>
            </Box>
        </VStack>
    );
}
