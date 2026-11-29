import { NavLink } from 'react-router-dom'
import { Menu } from 'antd'
import { HomeOutlined, ProductFilled, SettingOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/auth.context';

const Header = () => {
    const [current, setCurrent] = useState('mail');
    const {user} = useContext(AuthContext);
    console.log(user);
    const onClick = e => {
        console.log('click ', e);
        setCurrent(e.key);
    };
    const items = [
        {
            label: <NavLink to="/">Home</NavLink>,
            key: 'home',
            icon: <HomeOutlined />,
        },
        {
            label: <NavLink to="/users">Users</NavLink>,
            key: 'users',
            icon: <UsergroupAddOutlined />,
        },
        {
            label: <NavLink to="/books">Books</NavLink>,
            key: 'books',
            icon: <ProductFilled />,
        },
        {
            label: 'Cài đặt',
            key: 'setting',
            icon: <SettingOutlined />,
            children: [
                {
                    label: <NavLink to="/login">Đăng nhập</NavLink>,
                    key: 'login',
                },
                {
                    label: 'Đăng xuất',
                    key: 'register',
                }
            ]
        }

    ];
    return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;

}

export default Header