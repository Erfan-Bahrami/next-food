import React from "react";
import type { User } from "../../../type/user";
import Link from "next/link";
import DeleteUser from "./DeleteUser";
import EditUser from "./EdirUser";


async function users() {

    const Fetchusers = async (): Promise<User[]> => {
        const res = await fetch(`${process.env.JSON_SERVER_URL}/users`  , {
          cache: "no-store"
        }
       )
        return res.json()
    }
    const user = await Fetchusers()
    console.log(user)
  return (
    <>
      <section className="panel mt-3">
        <div className="panel-header">
          <div>
            <h2 className="h5 mb-1 section-title">
              <i className="bi bi-people" aria-hidden="true"></i>
              <span>کاربران اخیر</span>
            </h2>
            <p className="text-muted mb-0">
             آخرین فعالیت‌های حساب در سراسر فضای کاری.
            </p>
          </div>
          <a className="btn btn-outline-secondary btn-sm" href="/admin/users">
           مدیریت کاربران
          </a>
        </div>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">شماره</th>
                <th scope="col">نام</th>
                
                <th scope="col">نقش</th>
                <th scope="col">آیدی</th>
                <th scope="col" className="text-end">
                 ویرایش
                </th>
                <th scope="col" className="text-end">
                 حذف
                </th>
              </tr>
            </thead>
            <tbody>
            {
              user.map((user , index) => (
                 <tr key={user.id}>
                  <td>
                  {index + 1}
                  </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      className="avatar-img avatar-sm"
                      src="/admin/assets/images/avatar/photo_2026-11-16_22-26-06.jpg"
                      alt="Sarah Ahmed"
                    />
                    <div>
                      <p className="fw-semibold mb-0">{user.name}</p>
                      <p className="text-muted small mb-0">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td>{user.role}</td>
                <td>{user.id.slice(0,5)}....</td>
                <td>
                
                  <EditUser user={user}/>
                </td>
              <td>
                  <DeleteUser userid={user.id}/>
                </td>
              
              </tr>
              ))
            }
             
            
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default users;
