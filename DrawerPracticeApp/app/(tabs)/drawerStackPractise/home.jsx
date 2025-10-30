import {View , Text , TouchableOpacity} from "react-native"
import { useNavigation } from "@react-navigation/native"
export default function Home(){
const navigation = useNavigation()
return(
    <View>
        <Text>Home</Text>
        <TouchableOpacity onPress={() => navigation.navigate("/details")}>
            <Text>Перейти до Details</Text>
        </TouchableOpacity>
    </View>
)
}