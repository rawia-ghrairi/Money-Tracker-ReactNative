import { Text, View } from "react-native";
import {Link } from "expo-router";
import {Image } from "expo-image";
import { Background } from "@react-navigation/elements";
import {COLORS} from "@/constants/colors.js";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const SafeScreen =({children}) =>{
    const insets= useSafeAreaInsets();
    return (
        <View style={{paddingTop:insets.top, flex:1,backgroundColor: COLORS }}>
            {children}
        </View>
    );
};
export default SafeScreen ;