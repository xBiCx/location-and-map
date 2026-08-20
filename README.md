# location-and-map

แอป Expo (React Native) สำหรับแสดงสถานที่สำคัญ (Point of Interest) 10 แห่งบนแผนที่ เมื่อกดเลือกสถานที่จากรายชื่อ แผนที่จะเลื่อน/ซูมไปยังตำแหน่งนั้นโดยอัตโนมัติ และหมุด (marker) แต่ละจุดจะมีป้ายกำกับชื่อสถานที่แสดงอยู่บนแผนที่

## ฟีเจอร์

- รายชื่อสถานที่สำคัญ 10 แห่ง แสดงเป็นลิสต์ด้านล่างแผนที่ ([constants/places.ts](constants/places.ts))
- กดเลือกสถานที่ในลิสต์ → แผนที่เลื่อนไปยังตำแหน่งที่เลือกพร้อมแอนิเมชัน และรายการ/หมุดที่เลือกจะถูกไฮไลต์
- กดหมุดบนแผนที่ได้โดยตรง เพื่อเลือกสถานที่นั้นเช่นกัน
- หมุดทุกจุดแสดงป้ายชื่อสถานที่ (label) อยู่บนแผนที่ตลอดเวลา ไม่ต้องกดหมุดก่อนถึงจะเห็นชื่อ
- ขอสิทธิ์ตำแหน่งผู้ใช้ (foreground location) เพื่อแสดงตำแหน่งปัจจุบันบนแผนที่ (ถ้าอนุญาต)

## เทคโนโลยีที่ใช้

- [Expo SDK 54](https://docs.expo.dev/versions/v54.0.0/) + [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)
- [react-native-maps](https://github.com/react-native-maps/react-native-maps) สำหรับแสดงแผนที่และหมุด
- [expo-location](https://docs.expo.dev/versions/latest/sdk/location/) สำหรับขอตำแหน่งผู้ใช้ปัจจุบัน

## วิธีติดตั้งและรัน

1. ติดตั้ง dependencies

   ```bash
   npm install
   ```

2. เริ่มเซิร์ฟเวอร์พัฒนา (Metro)

   ```bash
   npx expo start
   ```

3. เปิดแอปด้วยวิธีใดวิธีหนึ่งจากผลลัพธ์ที่แสดงในเทอร์มินัล:

   - **สแกน QR code ด้วยแอป [Expo Go](https://expo.dev/go)** บนมือถือ (ต้องใช้ Wi-Fi เครือข่ายเดียวกันกับคอมพิวเตอร์ และเวอร์ชัน Expo Go ต้องรองรับ SDK 54)
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Development build](https://docs.expo.dev/develop/development-builds/introduction/)

   > **แก้ปัญหาสแกน QR แล้วหน้าจอขึ้นขาว/ไม่มีอะไรเกิดขึ้น:** ส่วนใหญ่มาจากมือถือเชื่อมต่อกับเซิร์ฟเวอร์ Metro ไม่ได้ (ไฟร์วอลล์/เครือข่ายบล็อก หรืออยู่คนละเครือข่ายกับคอม) ให้ลองรันด้วยโหมด tunnel แทน:
   >
   > ```bash
   > npx expo start --tunnel
   > ```

## วิธีใช้งานแอป

1. เปิดแอป จะเห็นแผนที่ด้านบนพร้อมหมุดของสถานที่ทั้ง 10 แห่ง (มีป้ายชื่อกำกับ) และรายชื่อสถานที่ด้านล่าง
2. แตะรายการสถานที่ที่ต้องการในลิสต์ → แผนที่จะเลื่อน/ซูมไปยังตำแหน่งนั้น และรายการที่เลือกจะถูกไฮไลต์
3. หรือแตะหมุดบนแผนที่โดยตรงก็เลือกสถานที่นั้นได้เช่นกัน

## การเพิ่ม/แก้ไขสถานที่

แก้ไขได้ที่ [constants/places.ts](constants/places.ts) โดยเพิ่ม/แก้ object ในอาร์เรย์ `PLACES` แต่ละรายการต้องมี `id` (ไม่ซ้ำ), `name`, `latitude`, `longitude`, และ `description`
