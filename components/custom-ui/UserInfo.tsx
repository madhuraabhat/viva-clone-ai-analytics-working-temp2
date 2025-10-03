import React from "react";

/**
 * UserInfo - Displays a user avatar, name, and dropdown arrow.
 * Props:
 *   - name: string
 *   - avatarUrl?: string (optional, fallback to initials)
 */
interface UserInfoProps {
  name: string;
  avatarUrl?: string;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

const UserInfo: React.FC<UserInfoProps> = ({ name, avatarUrl }) => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span className="text-gray-700 font-bold">{getInitials(name)}</span>
      )}
    </div>
    <span className="font-semibold text-gray-900">{name}</span>
    <span className="text-gray-500 text-lg">▼</span>
  </div>
);

export default UserInfo;
