
import { Flex, Heading, IconButton, Text, Spacer } from "@chakra-ui/react"; 
import { IoIosMenu } from "react-icons/io";
import { MdOutlineSmartToy } from "react-icons/md"; 




export default function Navbar({ onToggle }) {

  const bgColor = "white"; 
  const textColor = "gray.800";
  const iconColor = "blue.500"; 

  return (
    <Flex
     zIndex="10"
      bg={bgColor}
      color={textColor}
      align="center"
      justify="space-between"
      px={5}
      h="60px"
      shadow="sm"
      borderBottom="1px solid"
      borderColor="gray.200"
      gridColumn="1 / 3"
    >
      <Flex align="center" gap={3}>
        {/* <IconButton
          aria-label="Toggle Sidebar"
          icon={<Icon as={IoIosMenu} w={6} h={6} color={"black"} />}
        //   variant="ghost"
        //   color={textColor}
        
          onClick={onToggle}
          size="lg"
        /> */}

      
      <IoIosMenu onClick={onToggle} size={30} cursor={"pointer"} />
        

       
        <MdOutlineSmartToy size="24px" color={iconColor} />
        <Heading fontSize="18px" fontWeight="semibold">
          Mariam AI Assistant
        </Heading>
        <Text fontSize="sm" color="gray.500" ml={2} display={{ base: 'none', md: 'block' }}>
          Always here to help
        </Text>
      </Flex>

      <Spacer />

      
    </Flex>
  );
}