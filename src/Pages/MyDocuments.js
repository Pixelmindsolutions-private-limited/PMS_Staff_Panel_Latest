import React, { useState } from 'react';
import {
  FiFile, FiFolder, FiDownload, FiTrash2, FiShare2,
  FiSearch, FiMoreVertical, FiUser, FiStar,
  FiImage, FiFileText, FiVideo, FiMusic, FiArchive, FiGrid, FiList
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --t50:#f0fdfa;--t100:#ccfbf1;--t200:#99f6e4;--t300:#5eead4;--t400:#33ab9f;
    --t500:#14b8a6;--t600:#009788;--t700:#007a6e;--t800:#115e59;
    --s100:#f1f5f9;--s200:#e2e8f0;--s400:#94a3b8;--s500:#64748b;
    --s600:#475569;--s700:#334155;--s800:#1e293b;
    --sur:#fff;--sur2:#f8fffe;
    --rsm:8px;--rmd:14px;--rlg:20px;
    --shmd:0 4px 16px rgba(13,148,136,.10),0 2px 6px rgba(13,148,136,.06);
    --shlg:0 10px 40px rgba(13,148,136,.14),0 4px 12px rgba(13,148,136,.08);
    --glow:0 0 0 3px rgba(20,184,166,.16);
  }
*{box-sizing:border-box;}
.md-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.md-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.stor-main-left{}
.search-input::placeholder{color:var(--s400);}
.doc-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--t300),var(--t500));}
.table-wrap::-webkit-scrollbar{height:5px;}
.table-wrap::-webkit-scrollbar-track{background:var(--t50);}
.table-wrap::-webkit-scrollbar-thumb{background:var(--t300);border-radius:3px;}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;}
thead tr{background:linear-gradient(to right,var(--t50),var(--t100));}
thead th{padding:13px 16px;text-align:left;font-size:10px;font-weight:700;
    text-transform:uppercase;letter-spacing:.06em;color:var(--t700);
    white-space:nowrap;border-bottom:2px solid var(--t200);}
tbody tr{transition:background .15s;border-bottom:1px solid var(--s100);}
tbody tr:last-child{border-bottom:none;}
tbody tr:hover{background:var(--t50);}
td{padding:12px 16px;vertical-align:middle;}
`;

const documents = [
  { id:1, name:'Project Proposal.pdf',     type:'pdf',     size:'2.4 MB',   category:'work',     uploadDate:'2024-06-15', modifiedDate:'2024-06-18', sharedWith:3,  starred:true,  tags:['proposal','client','q2'],       thumbnail:'📄' },
  { id:2, name:'Quarterly Report.docx',    type:'doc',     size:'1.8 MB',   category:'work',     uploadDate:'2024-06-10', modifiedDate:'2024-06-12', sharedWith:5,  starred:true,  tags:['report','quarterly','financial'],thumbnail:'📝' },
  { id:3, name:'Team Photo.jpg',           type:'image',   size:'4.2 MB',   category:'personal', uploadDate:'2024-06-08', modifiedDate:'2024-06-08', sharedWith:8,  starred:false, tags:['team','photo','event'],          thumbnail:'🖼️' },
  { id:4, name:'Budget Spreadsheet.xlsx',  type:'sheet',   size:'3.1 MB',   category:'work',     uploadDate:'2024-06-05', modifiedDate:'2024-06-20', sharedWith:2,  starred:true,  tags:['budget','finance','2024'],       thumbnail:'📊' },
  { id:5, name:'Presentation Deck.pptx',   type:'ppt',     size:'5.7 MB',   category:'work',     uploadDate:'2024-06-03', modifiedDate:'2024-06-17', sharedWith:12, starred:false, tags:['presentation','client','deck'],  thumbnail:'📑' },
  { id:6, name:'Vacation Photos.zip',      type:'archive', size:'45.2 MB',  category:'personal', uploadDate:'2024-05-28', modifiedDate:'2024-05-28', sharedWith:0,  starred:false, tags:['vacation','photos','family'],    thumbnail:'📦' },
  { id:7, name:'Meeting Recording.mp4',    type:'video',   size:'125.8 MB', category:'work',     uploadDate:'2024-05-25', modifiedDate:'2024-05-25', sharedWith:4,  starred:false, tags:['meeting','recording','team'],    thumbnail:'🎥' },
  { id:8, name:'Resume.pdf',               type:'pdf',     size:'1.2 MB',   category:'personal', uploadDate:'2024-05-20', modifiedDate:'2024-06-10', sharedWith:0,  starred:true,  tags:['resume','career','professional'],thumbnail:'📄' },
];

const catCls = c => ({work:'cat-work',personal:'cat-personal'}[c]||'');
const fmtDate = d => new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
const storageStats = {
  used:45.2, total:100,
  total_files: documents.length,
  images: documents.filter(d=>d.type==='image').length,
  pdfs:   documents.filter(d=>d.type==='pdf').length,
};

const MyDocuments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [catFilter, setCatFilter]   = useState('all');
  const [viewMode, setViewMode]     = useState('grid');

  const filtered = documents.filter(d => {
    const s = searchTerm.toLowerCase();
    const matchSearch = d.name.toLowerCase().includes(s) || d.tags.some(t=>t.toLowerCase().includes(s));
    const matchCat = catFilter==='all'
      || (catFilter==='starred' ? d.starred : d.category===catFilter);
    return matchSearch && matchCat;
  });

  return (
    <div className="md-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="md-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="md-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="md-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="md-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiFolder/></span>My Documents</h1>
            <p className="md-sub [font-size:13px] [color:#64748b] [margin:0]">Manage and organise your documents and files</p>
          </div>
          <div className="view-toggle [display:flex] [background:#fff] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [overflow:hidden] [align-self:flex-start]">
            <button className={`vt-btn ${viewMode==='grid'?'vt-active':'vt-inactive'}`} onClick={()=>setViewMode('grid')}>
              <FiGrid className="text-[12px]"/>Grid
            </button>
            <button className={`vt-btn ${viewMode==='list'?'vt-active':'vt-inactive'}`} onClick={()=>setViewMode('list')}>
              <FiList className="text-[12px]"/>List
            </button>
          </div>
        </div>

        {/* Storage Stats */}
        <div className="storage-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:10px] [margin-bottom:18px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px] min-[640px]:[margin-bottom:22px]">
          {/* Storage bar — spans 2 cols on mobile, 1 on desktop */}
          <div className="stor-main [background:#fff] [border-radius:20px] [padding:16px] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border-left:4px_solid_#33ab9f] [grid-column:1/-1] [display:flex] [align-items:center] [justify-content:space-between] [gap:14px] [flex-wrap:wrap] min-[640px]:[grid-column:auto] min-[640px]:[display:block]">
            <div className="stor-main-left">
              <div className="stor-label [font-size:11px] [font-weight:600] [color:#009788] [margin-bottom:2px]">Storage Used</div>
              <div className="stor-val [font-family:'Syne',sans-serif] [font-size:clamp(20px,3vw,24px)] [font-weight:800] [color:#007a6e] [line-height:1] [margin-bottom:2px]">{storageStats.used} GB</div>
              <div className="stor-sub [font-size:10px] [color:#64748b]">of {storageStats.total} GB total</div>
            </div>
            <div className="w-full max-w-[none]">
              <div className="stor-bar-track mt-[8px] [width:100%] [height:5px] [background:#ccfbf1] [border-radius:3px] [overflow:hidden] [margin-top:10px]">
                <div className="stor-bar-fill [height:100%] [border-radius:3px] [background:linear-gradient(90deg,#33ab9f,#009788)] [transition:width_.6s_ease]" style={{width:`${(storageStats.used/storageStats.total)*100}%`}}/>
              </div>
            </div>
          </div>

          {[
            {label:'Total Files',  val:storageStats.total_files, color:'var(--t700)', bar:'var(--t400)'},
            {label:'Images',       val:storageStats.images,      color:'#7c3aed',     bar:'#8b5cf6'    },
            {label:'PDF Files',    val:storageStats.pdfs,        color:'#dc2626',     bar:'#ef4444'    },
          ].map((s,i)=>(
            <div key={i} className="stat-tile [background:#fff] [border-radius:20px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border-left:4px_solid_#33ab9f] [transition:transform_.2s,box-shadow_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--bar':s.bar}}>
              <div className="st-val [font-family:'Syne',sans-serif] [font-size:clamp(20px,3vw,24px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:s.color}}>{s.val}</div>
              <div className="st-label [font-size:11px] [font-weight:500] [color:#64748b]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter bar */}
        <div className="filter-bar [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px_16px] [margin-bottom:18px] [display:flex] [flex-direction:column] [gap:12px] min-[768px]:[flex-direction:row] min-[768px]:[align-items:center] min-[768px]:[justify-content:space-between]">
          <div className="search-wrap [position:relative] [flex:1] [min-width:0]">
            <FiSearch className="search-icon [position:absolute] [left:13px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]"/>
            <input className="search-input [width:100%] [padding:10px_14px_10px_40px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" type="text"
              placeholder="Search by name or tags…"
              value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}/>
          </div>
          <select className="sel [padding:9px_30px_9px_13px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='11'_height='11'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_9px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={catFilter} onChange={e=>setCatFilter(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="starred">Starred</option>
            <option value="shared">Shared</option>
          </select>
        </div>

        {/* Grid View */}
        {viewMode==='grid' && filtered.length>0 && (
          <div className="docs-grid [display:grid] [grid-template-columns:1fr] [gap:12px] min-[480px]:[grid-template-columns:repeat(2,1fr)] min-[768px]:[grid-template-columns:repeat(3,1fr)] min-[768px]:[gap:14px] min-[1200px]:[grid-template-columns:repeat(4,1fr)]">
            {filtered.map(doc=>(
              <div key={doc.id} className="doc-card [background:#fff] [border-radius:20px] [padding:16px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [transition:all_.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]">
                <div className="doc-card-top [display:flex] [align-items:flex-start] [justify-content:space-between] [margin-bottom:12px]">
                  <div className="doc-thumb [width:40px] [height:40px] [border-radius:10px] [display:flex] [align-items:center] [justify-content:center] [font-size:18px] [background:#f0fdfa] [flex-shrink:0] [border:1px_solid_#ccfbf1]">{doc.thumbnail}</div>
                  <div className="doc-name-wrap [flex:1] [min-width:0] [margin:0_8px]">
                    <div className="doc-name [font-size:12px] [font-weight:700] [color:#1e293b] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap] [margin-bottom:2px]">{doc.name}</div>
                    <span className="doc-type-tag [font-size:10px] [font-weight:700] [color:#009788] [background:#f0fdfa] [border:1px_solid_#99f6e4] [padding:1px_7px] [border-radius:20px] [display:inline-block]">{doc.type.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-[4px] shrink-0">
                    {doc.starred && <FiStar className="star-icon [color:#f59e0b] [font-size:13px] [flex-shrink:0]"/>}
                    <button className="more-btn [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:14px] [padding:2px] [border-radius:5px] [display:flex] [align-items:center] hover:[background:#f0fdfa] hover:[color:#009788]"><FiMoreVertical/></button>
                  </div>
                </div>

                <div className="doc-meta [display:flex] [flex-direction:column] [gap:4px] [margin-bottom:10px]">
                  <div className="doc-meta-row [display:flex] [justify-content:space-between] [font-size:10px] [color:#64748b]">
                    <span>Size</span><span className="doc-meta-val [font-weight:600] [color:#334155]">{doc.size}</span>
                  </div>
                  <div className="doc-meta-row [display:flex] [justify-content:space-between] [font-size:10px] [color:#64748b]">
                    <span>Modified</span><span className="doc-meta-val [font-weight:600] [color:#334155]">{fmtDate(doc.modifiedDate)}</span>
                  </div>
                  {doc.sharedWith>0 && (
                    <div className="doc-meta-row [display:flex] [justify-content:space-between] [font-size:10px] [color:#64748b]">
                      <span>Shared with</span>
                      <span className="doc-meta-val text-[#009788] [font-weight:600] [color:#334155]" >{doc.sharedWith} people</span>
                    </div>
                  )}
                </div>

                <span className={`cat-badge ${catCls(doc.category)}`}>{doc.category}</span>
                <div className="tags-wrap [display:flex] [flex-wrap:wrap] [gap:3px] [margin-bottom:12px]">
                  {doc.tags.slice(0,2).map((t,i)=><span key={i} className="tag [padding:2px_8px] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:9px] [font-weight:600]">{t}</span>)}
                  {doc.tags.length>2&&<span className="tag-more [padding:2px_7px] [background:#f1f5f9] [color:#64748b] [border-radius:20px] [font-size:9px] [font-weight:600]">+{doc.tags.length-2}</span>}
                </div>

                <div className="card-actions [display:flex] [gap:6px] [padding-top:10px] [border-top:1px_solid_#f0fdfa]">
                  <button className="btn-dl [flex:1] [display:flex] [align-items:center] [justify-content:center] [gap:5px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:7px] [font-family:'DM_Sans',sans-serif] [font-size:11px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_2px_8px_rgba(13,148,136,.20)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)]"><FiDownload className="text-[11px]"/>Download</button>
                  <button className="btn-share [display:flex] [align-items:center] [justify-content:center] [width:30px] [height:30px] [border:1.5px_solid_#99f6e4] [border-radius:8px] [background:#f0fdfa] [color:#009788] [cursor:pointer] [font-size:13px] [transition:all_.15s] [flex-shrink:0] hover:[background:#ccfbf1]"><FiShare2/></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode==='list' && filtered.length>0 && (
          <div className="list-card [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [overflow:hidden]">
            <div className="table-wrap [overflow-x:auto] [-webkit-overflow-scrolling:touch]">
              <table>
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Category</th>
                    <th>Size</th>
                    <th>Modified</th>
                    <th>Shared</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(doc=>(
                    <tr key={doc.id}>
                      <td>
                        <div className="flex items-center gap-[10px]">
                          <span className="text-lg shrink-0">{doc.thumbnail}</span>
                          <div>
                            <div className="flex items-center gap-[6px]">
                              <span className="list-doc-name [font-size:13px] [font-weight:700] [color:#1e293b] [margin-bottom:2px]">{doc.name}</span>
                              {doc.starred&&<FiStar className="text-[#f59e0b] text-xs"/>}
                            </div>
                            <span className="list-doc-type [font-size:10px] [font-weight:600] [color:#009788] [background:#f0fdfa] [border:1px_solid_#99f6e4] [padding:1px_7px] [border-radius:20px] [display:inline-block] [margin-top:2px]">{doc.type.toUpperCase()}</span>
                          </div>
                        </div>
                      </td>
                      <td><span className={`cat-badge ${catCls(doc.category)}`}>{doc.category}</span></td>
                      <td><span className="list-size [font-size:12px] [color:#475569] [white-space:nowrap]">{doc.size}</span></td>
                      <td><span className="list-date [font-size:12px] [color:#475569] [white-space:nowrap]">{fmtDate(doc.modifiedDate)}</span></td>
                      <td>
                        <div className="shared-cell [display:flex] [align-items:center] [gap:4px] [font-size:12px] [color:#64748b]">
                          <FiUser className="text-[11px] text-[#33ab9f]"/>
                          {doc.sharedWith}
                        </div>
                      </td>
                      <td>
                        <div className="action-btns [display:flex] [gap:4px]">
                          <button className="tbl-btn tbl-dl [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_.15s] [background:transparent] [color:#009788] hover:[background:#f0fdfa]"  title="Download"><FiDownload/></button>
                          <button className="tbl-btn tbl-share [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_.15s] [background:transparent] [color:#16a34a] hover:[background:#f0fdf4]" title="Share"><FiShare2/></button>
                          <button className="tbl-btn tbl-del [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_.15s] [background:transparent] [color:#dc2626] hover:[background:#fef2f2]"  title="Delete"><FiTrash2/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filtered.length===0 && (
          <div className="empty [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:48px_24px] [text-align:center]">
            <div className="empty-icon [font-size:36px] [color:#5eead4] [margin-bottom:12px]"><FiFolder/></div>
            <p className="empty-title [font-family:'Syne',sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [margin:0_0_6px]">No documents found</p>
            <p className="empty-sub [font-size:13px] [color:#64748b] [margin:0_0_20px]">Try adjusting your search or filters</p>
            <button className="btn-upload [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:12px_20px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_12px_rgba(13,148,136,.28)] hover:[transform:translateY(-1px)]">
              <FiFile className="text-sm"/>Upload Your First Document
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyDocuments;