FROM quay.io/globaltechinc/suhail-v3

RUN git clone https://github.com/GlobalTechInfo/Suhail-Md-3.0 /root/smdd

WORKDIR /root/smdd

RUN npm ci

EXPOSE 8000

CMD ["npm","start"]
