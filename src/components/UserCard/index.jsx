import React from "react";

const UserCard = ({users}) => {
  return (
    <div>
      <div className="text-[24px] font-bold mb-8 text-center">Danh Thiếp Mẫu</div>
      <div className=" grid grid-cols-3 gap-8" >
        {users.map((item) => (
            <div className="flex md:flex-col justify-center items-center rounded-[-10px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.1)] p-4 rounded-3xl border-[1px] border-solid border-[#7e7b7b]" key={item.id}>
                <img className="w-24 h-24 rounded-full object-cover" src={item.avatar} alt="" />
                <div className="text-[20px] font-semibold">{item.name}</div>
                <div className="text-[18px] ">{item.position}</div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default UserCard;
