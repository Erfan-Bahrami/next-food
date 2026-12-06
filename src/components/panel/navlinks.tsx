import React from 'react'
import Link from 'next/link'
import LogoutButton from './LogoutButton'
function navlinks() {
  return (
    <>
     <aside className="admin-sidebar" id="adminSidebar" aria-label="Main navigation">
            <div className="sidebar-header">
              <a className="brand-mark" href="/admin" aria-label="adminHMD dashboard">
                <span className="brand-icon"><i className="bi bi-grid-1x2-fill" aria-hidden="true"></i></span>
                <span className="brand-copy">
                  <span className="brand-title">عرفان بهرامی</span>
                  <span className="brand-subtitle">Admin Template</span>
                </span>
              </a>
            </div>
      
            <nav className="sidebar-nav">
             <Link className="nav-link active" href="/admin" aria-current="page">
  <span className="nav-icon"><i className="bi bi-speedometer2" aria-hidden="true"></i></span>
  <span className="nav-text">داشبورد</span>
</Link>

<Link className="nav-link" href="/admin/users">
  <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
  <span className="nav-text">مدیریت کاربران</span>
</Link>

<Link className="nav-link" href="/admin/addusers">
  <span className="nav-icon"><i className="bi bi-person-plus" aria-hidden="true"></i></span>
  <span className="nav-text">افزودن کاربر</span>
</Link>

<Link className="nav-link" href="/admin/products">
  <span className="nav-icon"><i className="bi bi-person-badge" aria-hidden="true"></i></span>
  <span className="nav-text">مدیریت محصولات</span>
</Link>

<Link className="nav-link" href="/admin/additem">
  <span className="nav-icon"><i className="bi bi-bar-chart-line" aria-hidden="true"></i></span>
  <span className="nav-text">افزودن محصول</span>
</Link>

<Link className="nav-link" href="/admin/revieo">
  <span className="nav-icon"><i className="bi bi-table" aria-hidden="true"></i></span>
  <span className="nav-text">مدیریت نظرات</span>
</Link>

<Link className="nav-link" href="/admin/menus">
  <span className="nav-icon"><i className="bi bi-ui-checks-grid" aria-hidden="true"></i></span>
  <span className="nav-text">مدیریت منوها</span>
</Link>

<Link className="nav-link" href="/admin/categories">
  <span className="nav-icon"><i className="bi bi-grid-3x3-gap" aria-hidden="true"></i></span>
  <span className="nav-text">مدیریت دسته‌بندی‌ها</span>
</Link>


                <LogoutButton />
             
             
            </nav>
      
            <div className="sidebar-user">
              <img className="avatar-img avatar-md sidebar-user-avatar" src="/admin/assets/images/avatar/avatar.jpg" alt="Admin Hasan" />
              <strong>عرفان بهرامی</strong>
              <small>پنل کاربری</small>
            </div>
      
            <div className="sidebar-footer">
              <span className="status-dot"></span>
              <span className="sidebar-footer-text">System running smoothly</span>
            </div>
          </aside>
    </>
  )
}

export default navlinks