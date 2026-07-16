import { test, expect, request } from '@playwright/test';

/*
GET https://api.escuelajs.co/api/v1/users - ALL
GET https://api.escuelajs.co/api/v1/users/1 - byID
POST https://api.escuelajs.co/api/v1/users/ - CREATE

PUT https://api.escuelajs.co/api/v1/users/1 - UPDATE
{
  "email": "john@mail.com",
  "name": "Change name"
}
POST https://api.escuelajs.co/api/v1/users/is-available - check email
{
  "email": "john@mail.com"
}  */ 