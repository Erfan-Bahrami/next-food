import React from 'react'
import SearchControl from "@/components/search/searchcontrol";
import api from '@/lib/api';
import type { Menu } from '../../../type/menu';
import { log } from 'console';
import Menuitem from './menuitem';
import Link from 'next/link';
import MenuAutoClose from "./../menuoutoclose"
const getMenus = async () : Promise<Menu[]> => {
  const res = await fetch(`${process.env.JSON_SERVER_URL}/menus`, {
    next:{
      revalidate:86400,
    }
  })
  return res.json()
};

async function mainheader() {
  
const menu = await getMenus()
 
  console.log(menu);
  
 
  return (
  <>
  <MenuAutoClose />
    <nav className="navbar navbar-expand-lg" id="nav">
      <div className="container">
        <Link className="navbar-brand" href="/">
          <div className="blogo">
            <div className="bico">
              <i className="fas fa-utensils"></i>
            </div>
            <div>
              <div className="bname">
                Eri<span>ke</span>
              </div>
              <div className="bsub">رستوران & فست فود</div>
            </div>
          </div>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
        >
          <i
            className="fas fa-bars"
            style={{ color: "var(--primary)", fontSize: "1.35rem" }}
          ></i>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav mx-auto">
          {
            menu.map((menu) => (
                <Menuitem key={menu.id} menu={menu}/>
            ))
          }
           
          </ul>

          <div className="d-flex align-items-center gap-1">
            {/* دکمه جستجو */}
            {/* <button id="navSearchBtn" title="Search">
              <i className="fas fa-search"></i>
            </button> */}
            <SearchControl />
            <Link href="/menu" className="nav-link nav-cta">
              
              <i className="fas fa-shopping-bag me-1 "></i>  سفارش دهید 
            </Link>
          </div>
        </div>
      </div>
    </nav>

  

  </>
  )
}

export default mainheader