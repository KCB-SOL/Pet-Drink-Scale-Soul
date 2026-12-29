# Nhạc nền lo-fi tự soạn cho Pet Drink: phím điện mềm, bass tròn, trống chổi, tiếng đĩa than nhẹ. Không dùng sóng vuông.
import numpy as np, wave, sys
sr=44100; bpm=74; beat=60/bpm; bars=40; N=int(round(bars*4*beat*sr)); rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N); revL=np.zeros(N); revR=np.zeros(N)
def lp(x,fc,order=2):
    f=np.fft.rfftfreq(len(x),1/sr); return np.fft.irfft(np.fft.rfft(x)/np.sqrt(1+(f/fc)**(2*order)),len(x))
def hp(x,fc):
    f=np.fft.rfftfreq(len(x),1/sr); return np.fft.irfft(np.fft.rfft(x)*(f/fc)**2/np.sqrt(1+(f/fc)**4),len(x))
def put(s,t,g=1,pan=0,rev=0):
    i=int(t*sr); idx=(i+np.arange(len(s)))%N; a=(pan+1)*np.pi/4
    np.add.at(L,idx,s*g*np.cos(a)); np.add.at(R,idx,s*g*np.sin(a))
    if rev: np.add.at(revL,idx,s*g*rev*np.cos(a)); np.add.at(revR,idx,s*g*rev*np.sin(a))
hz=lambda m:440*2**((m-69)/12)
def rhodes(m,d,v=1):
    n=int((d+1.1)*sr); t=np.arange(n)/sr; f=hz(m)*(1+rng.normal(0,.0008)); w=.0016*np.sin(2*np.pi*.55*t+rng.uniform(0,6))
    ph=2*np.pi*f*np.cumsum(1+w)/sr; idx=(1.3*v)*np.exp(-t*2.4)+.22
    s=np.sin(ph+idx*np.sin(ph))+.12*np.exp(-t*9)*np.sin(ph*4)+.32*np.sin(ph*2)*np.exp(-t*2.5)
    env=(1-np.exp(-t/.007))*np.exp(-t*(.55+ (m-48)*.012)); rel=np.where(t<d,1,np.exp(-(t-d)*6)); return s*env*rel*v
def bell(m,d,v=1):   # tiếng gõ gỗ mềm cho giai điệu
    n=int((d+1.4)*sr); t=np.arange(n)/sr; ph=2*np.pi*hz(m)*t+.05*np.sin(2*np.pi*4.6*t)*np.minimum(1,t*2)
    s=np.sin(ph)+.35*np.sin(2*ph)*np.exp(-t*3)+.05*np.sin(3*ph)*np.exp(-t*12); return s*(1-np.exp(-t/.012))*np.exp(-t*2.1)*v
def bass(m,d,v=1):
    n=int((d+.12)*sr); t=np.arange(n)/sr; ph=2*np.pi*hz(m)*t; s=np.sin(ph)+.25*np.sin(2*ph)*np.exp(-t*4); return s*(1-np.exp(-t/.01))*np.exp(-t*.9)*np.where(t<d,1,np.exp(-(t-d)*35))*v
def kick(v=1): t=np.arange(int(.32*sr))/sr; return np.sin(2*np.pi*(48*t+ (62/22)*(1-np.exp(-t*22))))*np.exp(-t*13)*(1-np.exp(-t/.002))*v
def snare(v=1): n=int(.26*sr); t=np.arange(n)/sr; x=lp(hp(rng.normal(0,1,n),700),3600)*np.exp(-t*19)*(1-np.exp(-t/.004)); return (x*.9+.35*np.sin(2*np.pi*185*t)*np.exp(-t*26))*v
def hat(v=1,d=.05): n=int(.18*sr); t=np.arange(n)/sr; return lp(hp(rng.normal(0,1,n),4200),8200)*np.exp(-t/d)*(1-np.exp(-t/.0015))*v
# vòng hoà âm: (bass, hợp âm)
A=[(38,[53,57,60,64]),(43,[53,57,59,64]),(36,[52,55,59,62]),(45,[52,55,60,64])]           # Dm9 G13 Cmaj9 Am7
B=[(41,[52,55,57,60]),(40,[50,55,59,62]),(38,[53,57,60,64]),(43,[53,57,60,65])]           # Fmaj9 Em7 Dm9 G11
plan=[A,A,A,B,A,A,B,B,A,A]; sw=.085*beat*2
# giai điệu thưa, mỗi câu 4 nhịp: (nhịp, nốt, dài)
M1=[(1,76,.9),(2.5,74,.5),(3,72,1.4),(5.5,71,.5),(6,69,1.6),(9,67,.9),(10,71,.9),(11.5,74,1.6),(14,72,1.8)]
M2=[(0.5,72,.5),(1,76,1.4),(3,79,.9),(4.5,78-1,.5),(5,74,1.8),(8.5,76,.5),(9,74,.9),(10.5,71,1.4),(13,69,.9),(14,67,1.8)]
M3=[(1,69,.9),(2,72,.9),(3,76,1.8),(6,74,.9),(7,71,.9),(9,69,.9),(10,72,.9),(11,77,1.4),(13,76,.9),(14.5,74,1.5)]
mel=[None,M1,M2,M3,None,M1,M3,M3,M2,None]; tt=lambda b: (b+ (sw/beat if abs(b*2%2-1)<1e-6 else 0))*beat
for p,(ch,ml) in enumerate(zip(plan,mel)):
    b0=p*16; dr= p not in (0,9); nhe= p==4
    for k,(ba,c) in enumerate(ch):
        s=b0+k*4
        for j,m in enumerate(c):
            put(rhodes(m,3.2*beat,.8),tt(s)+j*.018+rng.uniform(0,.008),.15,(-.35+.23*j),.35)
        for j,m in enumerate(c[1:]): put(rhodes(m,.9*beat,.5),tt(s+2.5)+j*.012,.07,(.3-.2*j),.35)
        if p: put(bass(ba,1.6*beat),tt(s),.15); put(bass(ba,.45*beat),tt(s+2.5),.11); put(bass(ba+7 if k%2 else ba+12,.5*beat),tt(s+3.5) if k%2 else tt(s+3),.09)
        if dr:
            for b,v in ((0,1),(2.5,.75)): put(kick(v),tt(s+b)+rng.uniform(0,.006),.25)
            if k%2 and not nhe: put(kick(.5),tt(s+1.5),.25)
            for b in (1,3): put(snare(.9),tt(s+b)+.012+rng.uniform(0,.006),.26,.05,.25)
            if not nhe:
                for e in range(8): put(hat(.8 if e%2==0 else .5,.03 if e!=7 else .07),tt(s+e/2)+rng.uniform(-.004,.006) if s+e else 0,.15*rng.uniform(.7,1.1),.25)
    if ml:
        for b,m,d in ml: put(bell(m,d*beat,rng.uniform(.8,1)),tt(b0+b)+rng.uniform(0,.014),.17,.12,.55)
# vang ngắn, nhân chập vòng nên nối đầu cuối liền nhau
n=int(1.5*sr); t=np.arange(n)/sr
def conv(x):
    ir=np.zeros(N); ir[:n]=lp(rng.normal(0,1,n),2600)*np.exp(-t*4.2)*np.minimum(1,t*60); ir/=np.sqrt((ir**2).sum()); return np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(ir),N)
L+=conv(revL)*.8; R+=conv(revR)*.8
# đĩa than: tiếng xì nhỏ và lách tách thưa
his=lp(hp(rng.normal(0,1,N),500),4500)*.0016; cr=np.zeros(N)
for i in rng.integers(0,N,int(N/sr*3.5)): cr[i]+=rng.exponential(.5)*rng.choice([-1,1])
cr=lp(hp(cr,900),4200)*.10
L=lp(L,6500)+his+cr; R=lp(R,6500)+np.roll(his,911)+cr*.7
x=np.stack([hp(L,45),hp(R,45)]); x/=np.abs(x).max(); x=np.tanh(x*1.35)/np.tanh(1.35)*.8
w=wave.open('lofi.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x.T*32767).astype('<i2').tobytes()); w.close(); print(N/sr)
