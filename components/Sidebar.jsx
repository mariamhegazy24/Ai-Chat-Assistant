
import {
    Box,
    VStack,
    Button,
    Flex,
    Text,
} from "@chakra-ui/react";
import { Drawer } from "@chakra-ui/react";
import { IoAdd, IoSettings } from "react-icons/io5";
import { FaBookmark } from "react-icons/fa";

const SidebarContent = ({ onClose }) => {
    const BG = "white";
    const buttonHoverBg = "blue.50";
    const buttonColor = "gray.700";
    const activeBg = "blue.100";
    const borderColor = "gray.200";

    const menuItems = [
        { label: "New Chat", icon: IoAdd, isPrimary: true },
        { label: "Settings", icon: IoSettings },
        { label: "Saved", icon: FaBookmark },
    ];

    return (
        <Box
            bg={BG}
            color={buttonColor}
            p={4}
            w="100%"
            h="100%"
            borderRight="1px solid"
            borderColor={borderColor}
            position="relative"
        >
            <Flex direction="column" justifyContent="space-between" h="100%">
                <VStack align="stretch" spacing={1}>
                    <Text fontWeight="bold" fontSize="lg" mb={2}>
                        Menu
                    </Text>

                    {menuItems.map((item, i) => {
                        const IconComponent = item.icon;
                        return (
                            <Button
                                key={i}
                                variant="ghost"
                                justifyContent="flex-start"
                                colorScheme={item.isPrimary ? "blue" : "gray"}
                                bg={item.isPrimary ? activeBg : "transparent"}
                                fontWeight={item.isPrimary ? "semibold" : "normal"}
                                _hover={{ bg: buttonHoverBg }}
                                onClick={onClose}
                            >
                                <IconComponent size={20} style={{ marginRight: '8px' }} />
                                {item.label}
                            </Button>
                        );
                    })}

                    <Text mt={6} fontWeight="bold" fontSize="lg" mb={2}>
                        Saved Chats
                    </Text>

                    <VStack align="stretch" spacing={1} maxH="40vh" overflowY="auto">
                        {(JSON.parse(localStorage.getItem("chat_history") || "[]")).map(
                            (item, i) => (
                                <Button
                                    key={i}
                                    variant="ghost"
                                    justifyContent="flex-start"
                                    size="sm"
                                    onClick={onClose}
                                >
                                    {item.title}
                                </Button>
                            )
                        )}
                    </VStack>
                </VStack>

                <Box
                    p={3}
                    borderTop="1px solid"
                    borderColor={borderColor}
                    textAlign="center"
                    fontSize="sm"
                    color="gray.500"
                >
                    Powered by Mariam AI
                </Box>
            </Flex>
        </Box>
    );
};

export default function Sidebar({ isOpen, onClose, isDrawer }) {
    // Mobile Drawer - Chakra UI v3 syntax
    if (isDrawer) {
        return (
            <Drawer.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} placement="start" size="xs">
                <Drawer.Backdrop />
                <Drawer.Positioner>
                    <Drawer.Content maxW="280px">
                        <Drawer.CloseTrigger />
                        <Drawer.Body p={0}>
                            <SidebarContent onClose={onClose} />
                        </Drawer.Body>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Drawer.Root>
        );
    }

    // Desktop Sidebar
    return isOpen ? <SidebarContent onClose={onClose} /> : null;
}