import { useState } from "react"
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native"
import { Button, Text, TextInput } from "react-native-paper"


export default function AuthScreen() {
    const [isSignUp, setSignUp] = useState<boolean>(false)

    const handleSwitchMode = () => {
        setSignUp((prev) => !prev)
    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.content}>
                <Text style={styles.title} variant="headlineMedium">
                    {isSignUp ? "Create Account" : "Welcome Back"}
                </Text>
                <TextInput label="Email"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                    mode="outlined"
                    style={styles.input}
                />
                <TextInput label="Password"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    mode="outlined"
                    style={styles.input}
                />
                <Button mode="contained" style={styles.button}> {isSignUp ? "Sign up" : "Sign in"}</Button>
                <Button
                    mode="text"
                    onPress={handleSwitchMode}
                    style={styles.switchModeButton}
                >{isSignUp ? "Already Have An Account? Sign in" : "Don't have an account? sign up"}</Button>
            </View>
        </KeyboardAvoidingView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5"
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: "center"
    },
    title: {
        marginBottom: 24,
        textAlign: "center",
    },
    input: {
        marginBottom: 16,
    },
    button: {
        marginTop: 8,
    },
    switchModeButton: {
        marginTop: 16,
    }
})