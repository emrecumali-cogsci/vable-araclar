"""FOCUS atlasından sayfa için sadeleştirilmiş 3D modeller üretir / builds simplified 3D models from the FOCUS atlas.
Gereken / requires: nibabel scikit-image scipy h5py fast-simplification. Bu betik MIT; çıktısı MGB Open Access License 1.0 kapsamındadır."""
import nibabel as nib, numpy as np, scipy.io as sio, h5py, json, base64, os
from scipy import ndimage
from skimage import measure
import fast_simplification as fs
import sys
# Kullanım / usage: python olustur.py <FOCUS Atlas klasörü (lh/, rh/, midline/)> [çıktı.js]
SRC=sys.argv[1]; OUT=sys.argv[2] if len(sys.argv)>2 else 'focus-yapilar.js'
NUC={'SN':900,'RN':700,'STN':500,'GPe':1400,'GPi':1000,'MB':300,'LGN':500,'MGN':400,'VPL':800,'VPM':600,'VLa':600,'VLP':1000,'PuMPuL':1400,'DN':1800,'OT':500}
TR=['BA04_ic','BA06_ic','BA123_vpl','medl','fx_precomm','fx_postcomm','Mtt','mfb_vta_to_nac','dDRTT_VL_cau','put_to_sn_ros','st_cmAmyg_to_hypothal']
b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def mesh(path,target):
    im=nib.load(path); d=(im.get_fdata()>0.5).astype(np.float32)
    f=3 if d.size>4e6 else 2
    pad=np.pad(d,2*f)
    ds=ndimage.zoom(ndimage.gaussian_filter(pad,f*0.6),1/f,order=1)
    v,fc,_,_=measure.marching_cubes(ds,0.5)
    v=v*f-2*f  # back to original voxel idx
    A=im.affine; v=v@A[:3,:3].T+A[:3,3]
    if len(fc)>target:
        v,fc=fs.simplify(v.astype(np.float32),fc.astype(np.int32),target_count=target)
    return v,fc
out={'nuc':[],'tr':[]}
for h in ('lh','rh'):
    for n,t in NUC.items():
        v,f=mesh(f'{SRC}/{h}/{n}.nii.gz',t)
        out['nuc'].append({'id':n,'h':h,'nv':len(v),'v':b64(np.round(v*100).astype(np.int16)),'f':b64(f.astype(np.uint16))})
        print(h,n,len(v),len(f))
v,f=mesh(f'{SRC}/midline/fx.nii.gz',1600); out['nuc'].append({'id':'fx','h':'m','nv':len(v),'v':b64(np.round(v*100).astype(np.int16)),'f':b64(f.astype(np.uint16))}); print('fx',len(v),len(f))
def fibers(path):
    try:
        m=sio.loadmat(path); F=m['fibers']; idx=m['idx'].ravel()
    except NotImplementedError:
        h=h5py.File(path); F=np.array(h['fibers']).T; idx=np.array(h['idx']).ravel()
    out=[]; s=0
    for L in idx.astype(int):
        out.append(F[s:s+L,:3]); s+=L
    return out
rng=np.random.default_rng(7)
def resample(p,n):
    d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]
    if d[-1]<1: return None
    t=np.linspace(0,d[-1],n); return np.stack([np.interp(t,d,p[:,i]) for i in range(3)],1)
for h in ('lh','rh'):
    for tname in TR:
        fb=[f for f in fibers(f'{SRC}/{h}/{tname}.mat') if len(f)>3]
        k=min(22,len(fb)); sel=rng.choice(len(fb),k,replace=False)
        L=np.median([np.linalg.norm(np.diff(fb[i],axis=0),axis=1).sum() for i in sel])
        npts=int(np.clip(L/2.5,8,36))
        rs=[resample(fb[i],npts) for i in sel]; rs=[r for r in rs if r is not None]
        arr=np.round(np.stack(rs)*100).astype(np.int16)
        out['tr'].append({'id':tname,'h':h,'n':len(rs),'p':npts,'v':b64(arr)})
        print(h,tname,len(fb),'->',len(rs),'x',npts, 'len~%.0fmm'%L)
meta={'source':'FOCUS atlas (Friedrich et al., 2026, Neuron) — https://www.focusatlas.org','license':'MGB Open Access License 1.0 (see LICENSE.md)','space':'MNI152NLin2009bAsym, mm','units':'int16 = mm*100',
 'modifications':'Selected structures; 0.1 mm masks smoothed, downsampled x2-3, surfaced with marching cubes and decimated (fast-simplification); tracts: <=22 randomly sampled streamlines per tract, resampled to 8-36 points. Not for analysis.'}
open(OUT,'w').write('/* Derived from the FOCUS atlas (Friedrich et al. 2026, Neuron; https://www.focusatlas.org). Licensed under the MGB Open Access License 1.0 — see LICENSE.md and NOTICE.md in this folder. Non-commercial academic use only. Not CC BY / MIT. */\nwindow.FOCUS='+json.dumps({'meta':meta,**out},separators=(',',':'))+';\n')
print(os.path.getsize(OUT))
