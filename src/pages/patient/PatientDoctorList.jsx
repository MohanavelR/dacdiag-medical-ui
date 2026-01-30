import React from "react";
import { Button, Input, Tag, Spin, Empty } from "antd";
import { SearchOutlined, FilterOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";

import { Link } from "react-router-dom"

const DoctorCard = ({ doctor }) => {
  const imageUrl = `https://ui-avatars.com/api/?name=${doctor.name}&background=0D8ABC&color=fff&size=256`;

  return (
    <Link to={`/patient/doctor-list/${doctor?.id}`} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 items-center">
      <div className="w-24 h-24 flex-shrink-0">
        <img
          src={imageUrl}
          alt={doctor.name}
          className="w-full h-full object-cover rounded-lg bg-gray-200"
        />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-gray-800 text-lg">
          Dr. {doctor.name}
        </h3>

        <p className="text-xs text-gray-500">
          Phone : {doctor.phone}
        </p>

        <p className="text-xs text-gray-500">
          City : {doctor?.user_add?.city || "N/A"}
        </p>

        <p className="text-xs text-gray-500">
          Gender : {doctor.gender}
        </p>

        <p className="font-bold text-blue-900 mt-1">
          ₹499{" "}
          <span className="text-gray-400 font-normal text-xs">
            per consultation
          </span>
        </p>
      </div>
    </Link>
  );
};


export default function PatientAppointmentList() {
  const { doctors, isLoading } = useSelector(
    (state) => state.patient
  );

  return (
    <div className="w-full p-6 md:p-10 bg-gray-50">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Book An Appointment
        </h1>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-800">
            Doctors
          </h2>

          <Tag
            color="blue"
            className="rounded-full px-3 border-none bg-blue-100 text-blue-800"
          >
            Total Doctors : {doctors?.length || 0}
          </Tag>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <Input
            placeholder="Search Doctors..."
            prefix={<SearchOutlined className="text-gray-400" />}
            className="rounded-lg md:w-64"
          />
          <Button icon={<FilterOutlined />}>Filter</Button>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-20">
          <Spin size="large" />
        </div>
      )}

      {/* Doctor List */}
      {!isLoading && doctors?.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!isLoading && doctors?.length === 0 && (
        <div className="flex justify-center py-20">
          <Empty description="No doctors available" />
        </div>
      )}
    </div>
  );
}
