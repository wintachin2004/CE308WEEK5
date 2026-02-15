import React, { useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import CustomButton from "./components/CustomButton";
import CustomInput from "./components/CustomInput";


interface FormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  address: string;
  gender: string;
  agree: boolean;
  dob: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  address?: string;
  gender?: string;
  agree?:  string;
  dob?: string;
}

export default function Index() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    gender: "",
    agree: false,
    dob: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showDate, setShowDate] = useState(false);

  const validateField = (
    name: keyof FormData,
    value: any
  ): string | undefined => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "กรุณากรอกชื่อ - นามสกุล";
        if (value.trim().length < 3)
          return "ชื่อ - นามสกุล ต้องมีอย่างน้อย 3 ตัวอักษร";
        return;

      case "email":
        if (!value.trim()) return "กรุณากรอกอีเมล";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "รูปแบบอีเมลไม่ถูกต้อง";
        return;

      case "phone":
        if (!value.trim()) return "กรุณากรอกเบอร์โทรศัพท์";
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value))
          return "เบอร์โทรศัพท์ต้องเป็นตัวเลข 10 หลัก";
        return;

      case "password":
        if (!value) return "กรุณากรอกรหัสผ่าน";
        if (value.length < 6)
          return "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
        return;

      case "confirmPassword":
        if (!value) return "กรุณายืนยันรหัสผ่าน";
        if (value !== formData.password)
          return "รหัสผ่านไม่ตรงกัน";
        return;

      case "address":
        if (!value.trim()) return "กรุณากรอกที่อยู่";
        if (value.trim().length < 10)
          return "ที่อยู่ต้องมีอย่างน้อย 10 ตัวอักษร";
        return;

      
        

      case "gender":
        if (!value) return "กรุณาเลือกเพศ";
        return;

      case "agree":
        if (!formData.agree) return "กรุณายอมรับข้อตกลง";
        return;

      case "dob":
        if (!value) return "กรุณาเลือกวันเกิด";

        const birth = new Date(value);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

        if (age < 13) return "อายุต้องมากกว่า 13 ปี";
        return;

    }
  };

  const handleChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);

    const allTouched: { [key: string]: boolean } = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    return isValid;
  };

  const handleSubmit = () => {
    Keyboard.dismiss();

    if (!validateForm()) {
      Alert.alert("ข้อมูลไม่ถูกต้อง", "กรุณาตรวจสอบข้อมูลใหม่อีกครั้ง");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        "สำเร็จ!",
        `ลงทะเบียนสำเร็จ\n\nชื่อ: ${formData.fullName}\nอีเมล: ${formData.email}\nเบอร์: ${formData.phone}\nที่อยู่: ${formData.address}`
      );
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      address: "",
      gender: "",
      agree: false,
      dob: "",

    });
    setErrors({});
    setTouched({});
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          className="flex-1 bg-gray-50"
          contentContainerClassName="pb-8"
          keyboardShouldPersistTaps="handled"
        >
          <View className="bg-blue-600 pt-16 pb-8 px-6">
            <Text className="text-white text-3xl font-bold">
              ลงทะเบียนสมาชิก
            </Text>
          </View>

          <View>
            <CustomInput
              label="ชื่อ - นามสกุล"
              value={formData.fullName}
              onChangeText={(v) => handleChange("fullName", v)}
              onBlur={() => handleBlur("fullName")}
              error={errors.fullName}
              touched={touched.fullName}
            />

            <CustomInput
              label="อีเมล"
              value={formData.email}
              onChangeText={(v) => handleChange("email", v)}
              onBlur={() => handleBlur("email")}
              error={errors.email}
              touched={touched.email}
            />

            <CustomInput
              label="เบอร์โทรศัพท์"
              value={formData.phone}
              onChangeText={(v) => handleChange("phone", v)}
              onBlur={() => handleBlur("phone")}
              error={errors.phone}
              touched={touched.phone}
            />

            <CustomInput
              label="รหัสผ่าน"
              value={formData.password}
              onChangeText={(v) => handleChange("password", v)}
              onBlur={() => handleBlur("password")}
              error={errors.password}
              touched={touched.password}
              secureTextEntry
            />

            <CustomInput
              label="ยืนยันรหัสผ่าน"
              value={formData.confirmPassword}
              onChangeText={(v) => handleChange("confirmPassword", v)}
              onBlur={() => handleBlur("confirmPassword")}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              secureTextEntry
            />

            {/* ที่อยู่ */}
            <View className="px-6 mt-4">
              <Text className="text-gray-700 font-medium mb-1">ที่อยู่</Text>

              <CustomInput
                label="ที่อยู่"
                value={formData.address}
                onChangeText={(v) => handleChange("address", v)}
                onBlur={() => handleBlur("address")}
                error={errors.address}
                touched={touched.address}
                multiline
                numberOfLines={4}
                maxLength={200}
                style={{ minHeight: 100, textAlignVertical: "top" }}
              />

              <Text className="text-right text-gray-500 text-sm mt-1">
                {formData.address.length}/200
              </Text>
            </View>

            <View className="mt-4 px-6">
              <CustomButton
                title="ลงทะเบียน"
                onPress={handleSubmit}
                loading={isLoading}
              />
              <CustomButton
                title="รีเซ็ทฟอร์ม"
                onPress={handleReset}
              />
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
