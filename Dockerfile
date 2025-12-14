# Define a imagem base
# O nginx é um servidor web leve e de código fonte aberto para realizar requisições HTTP
FROM nginx:latest

# Copia os arquivos da aplicação para o diretório padrão do servidor web do Nginx
COPY ./ /usr/share/nginx/html

# O Nginx expõe a porta 80 por padrão, onde o servidor web irá rodar
EXPOSE 80

# Comando para iniciar o servidor web Nginx em primeiro plano
CMD ["nginx", "-g", "daemon off;"]