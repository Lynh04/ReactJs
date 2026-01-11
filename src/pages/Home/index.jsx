import React from 'react'
import UserCard from '../../components/UserCard'

const Home = () => {
    //taọ mảng User
    const users = [
        {
            id: 1,
            name: "Nguyễn Văn A",
            position: "Quản lí dự án",
            avatar: "https://tse3.mm.bing.net/th/id/OIP.4qYwg15KFHKJWDM8DsgUDgHaHa?w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3"
        },
        {
            id: 2,
            name: "Trần Thị B",
            position: "Thiết kế đồ họa",
            avatar: "https://tse4.mm.bing.net/th/id/OIP.3qYwg15KFHKJWDM8DsgUDgHaHa?w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3"
        },
        {
            id: 3,
            name: "Lê Văn C",
            position: "Lập trình viên",
            avatar: "https://tse2.mm.bing.net/th/id/OIP.2qYwg15KFHKJWDM8DsgUDgHaHa?w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3"
        }
    ]
  return (
    <div>
        <UserCard users={users} />
    </div>
  )
}

export default Home